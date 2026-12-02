import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import {
  createTemporaryPassword,
  normalizeImportedUser,
  MAX_IMPORT_USERS,
  type ImportedUser,
} from "@/lib/import-security";
import { readLimitedJson, PayloadTooLargeError } from "@/lib/request-body";

export const maxDuration = 60;
const privateHeaders = {
  "Cache-Control": "no-store, private",
  Pragma: "no-cache",
};

type ImportResult = ImportedUser & {
  status: "created" | "error";
  temporaryPassword?: string;
  message?: string;
};

export async function POST(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const authorization = request.headers.get("authorization");

  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return NextResponse.json(
      { error: "La creación de usuarios no está configurada en el servidor." },
      { status: 503 },
    );
  }

  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Sesión requerida." }, { status: 401 });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const token = authorization.slice("Bearer ".length);
  const {
    data: { user: requester },
    error: authError,
  } = await adminClient.auth.getUser(token);

  if (authError || !requester) {
    return NextResponse.json({ error: "Sesión inválida." }, { status: 401 });
  }

  const requesterClient = createClient(supabaseUrl, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: { headers: { Authorization: authorization } },
  });
  const { data: administrator, error: administratorError } =
    await requesterClient.rpc("is_admin");

  if (administratorError || administrator !== true) {
    return NextResponse.json(
      { error: "No tienes permisos para crear usuarios." },
      { status: 403 },
    );
  }

  let body: {
    users?: ImportedUser[];
  } | null;
  try {
    body = (await readLimitedJson(request)) as typeof body;
  } catch (error) {
    if (error instanceof PayloadTooLargeError)
      return NextResponse.json(
        { error: "El archivo supera el tamaño permitido." },
        { status: 413, headers: privateHeaders },
      );
    return NextResponse.json(
      { error: "No se pudo leer la solicitud." },
      { status: 400, headers: privateHeaders },
    );
  }
  const users = body?.users;

  if (!Array.isArray(users) || users.length === 0) {
    return NextResponse.json(
      { error: "No se recibieron usuarios válidos." },
      { status: 400 },
    );
  }

  if (users.length > MAX_IMPORT_USERS) {
    return NextResponse.json(
      { error: "Cada importación admite como máximo 100 usuarios." },
      { status: 400 },
    );
  }

  const normalizedUsers = users.map(normalizeImportedUser);
  const seenEmails = new Set<string>();
  const results: ImportResult[] = [];

  for (const user of normalizedUsers) {
    if (!user) {
      results.push({
        firstName: "",
        lastName: "",
        email: "",
        status: "error",
        message: "Nombre, apellido o correo inválido.",
      });
      continue;
    }

    if (seenEmails.has(user.email)) {
      results.push({
        ...user,
        status: "error",
        message: "Correo duplicado en el archivo.",
      });
      continue;
    }
    seenEmails.add(user.email);

    const password = createTemporaryPassword();
    const { error } = await adminClient.auth.admin.createUser({
      email: user.email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: `${user.firstName} ${user.lastName}`,
        first_name: user.firstName,
        last_name: user.lastName,
        must_change_password: true,
        account_source: "admin_import",
      },
    });

    if (error) {
      results.push({
        ...user,
        status: "error",
        message: error.message,
      });
      continue;
    }

    results.push({
      ...user,
      status: "created",
      temporaryPassword: password,
    });
  }

  return NextResponse.json(
    {
      results,
      created: results.filter((result) => result.status === "created").length,
      failed: results.filter((result) => result.status === "error").length,
    },
    { headers: privateHeaders },
  );
}
