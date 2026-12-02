# Carlos Fernando López Rengifo - Web académica

Aplicacion web tipo CV academico para docente universitario, con pagina publica y panel admin.

## Produccion

- Sitio: https://carlos-lopez-academic.vercel.app
- Administracion: https://carlos-lopez-academic.vercel.app/admin
- Repositorio: https://github.com/carlolb1232/carlos-lopez-academic

## Stack

- Next.js 16 / React 19
- TypeScript 6 / Node.js 22.13 o superior
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Vercel para despliegue

## Rutas

- `/`: perfil publico, linea del tiempo, cursos, foros y publicaciones.
- `/admin`: panel protegido para editar perfil, cursos, foros, publicaciones, archivos e hitos.
- `/cv`: hoja de vida consultable e imprimible, generada con los registros del sitio.

## Funcionalidad

Con variables de Supabase configuradas, la aplicacion usa autenticacion, base de datos y almacenamiento reales. Sin ellas, activa un modo local de demostracion con `localStorage`.

- editar perfil profesional
- crear y eliminar cursos
- subir y descargar archivos reales por curso
- crear publicaciones
- crear hitos de linea del tiempo
- crear foros por curso
- responder foros hasta 3 niveles
- dar likes a foros y respuestas
- leer todo el contenido publico sin iniciar sesion
- registrarse o iniciar sesion para comentar, responder y dar likes
- alternar entre registro publico y alta controlada mediante `NEXT_PUBLIC_ALLOW_PUBLIC_SIGNUP`
- importar usuarios desde Excel o CSV cuando el registro publico esta deshabilitado
- generar y descargar contraseñas temporales aleatorias, sin derivarlas de datos personales
- permitir que cada usuario cambie su contraseña después de ingresar
- limitar cada like a una vez por usuario y elemento
- reservar el panel administrativo para el docente autorizado
- mostrar un loader durante ediciones, cargas de archivos y otros cambios de datos
- ofrecer navegación responsive mediante menú hamburguesa
- mostrar un contador discreto de visitas sin almacenar datos personales

## Manuales

- `manuales/Manual_de_usuario_Carlos_Lopez.docx`
- `manuales/Manual_de_usuario_Carlos_Lopez.pdf`
- `manuales/Manual_de_administrador_Carlos_Lopez.docx`
- `manuales/Manual_de_administrador_Carlos_Lopez.pdf`

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Antes de publicar:

```bash
npm ci
npm run verify
npm audit --omit=dev
APP_URL=http://localhost:3000 npm run smoke:public
```

`verify` ejecuta ESLint, TypeScript, pruebas unitarias y compilación de producción.
GitHub Actions repite estas comprobaciones en cada cambio. Las reglas de trabajo
para agentes de IA están en [AGENTS.md](AGENTS.md).

## Supabase

1. Copiar `.env.example` a `.env.local`.
2. Completar las variables de `.env.example`.
3. Solo en una base NUEVA, revisar y ejecutar `supabase/schema.sql` en el SQL editor. Contiene datos iniciales de demostración; nunca ejecutarlo como migración de una base existente.
4. Crear en Authentication el usuario administrador y registrar su UUID en `public.app_admins` desde una sesión de propietario de la base. La autorización usa `is_admin()`, no un correo en el navegador.
5. En instalaciones existentes, aplicar únicamente las migraciones incrementales revisadas en `supabase/migrations/`.
6. Configurar la Site URL de Supabase Auth con el dominio de produccion.

El script crea las tablas, politicas RLS, funciones, datos iniciales y el bucket privado `academic-files`. La lectura es publica; las interacciones requieren autenticacion y las mutaciones academicas requieren rol de administrador.

Si Supabase está configurado pero no responde, no se reemplazan registros remotos
con ejemplos locales. Se muestra un aviso y se permite volver a intentar. Si el
proyecto gratuito está pausado, reactivarlo desde su dashboard; no cambiar las
claves ni crear una base vacía como sustituto.

Los scripts `smoke:supabase` y `smoke:users` heredados MODIFICAN datos. Están
bloqueados salvo `ALLOW_MUTATING_SMOKE=true` y deben ejecutarse exclusivamente
contra un proyecto de pruebas explícitamente identificado, nunca en producción.

## Creacion de usuarios

- `NEXT_PUBLIC_ALLOW_PUBLIC_SIGNUP=true`: cada visitante puede crear su cuenta.
- `NEXT_PUBLIC_ALLOW_PUBLIC_SIGNUP=false`: solo el administrador crea cuentas desde `/admin` importando un archivo `.xlsx` o `.csv`.

En modo controlado, el servidor necesita `SUPABASE_SERVICE_ROLE_KEY`. Esta clave es privada y nunca debe usar el prefijo `NEXT_PUBLIC_`. Para cerrar completamente el registro abierto, tambien se debe desactivar `Allow new users to sign up` en Supabase Auth.

Cada importación admite hasta 100 personas. El endpoint valida la sesión y el rol
en el servidor, limita el cuerpo de la solicitud y devuelve credenciales con
`Cache-Control: no-store`. No envía contraseñas por correo: el administrador debe
descargarlas y entregarlas de forma privada. La contraseña temporal solicita un
cambio al entrar; esa indicación de metadatos no equivale a un bloqueo de permisos
en la base de datos.

## Despliegue gratuito

1. Subir el repositorio a GitHub.
2. Importarlo en Vercel.
3. Configurar las variables de `.env.example` por entorno. No subir `.env.local`.
4. Crear un despliegue sin promover el dominio, verificarlo y después promoverlo:

```bash
vercel deploy --prod --skip-domain --yes
APP_URL=https://URL-DEL-DESPLIEGUE npm run smoke:public
vercel promote https://URL-DEL-DESPLIEGUE --yes
```

Si el despliegue tiene protección, usar el acceso autenticado de Vercel, no
desactivarla para hacer pruebas. Revisar también el sitio en móvil, búsqueda,
filtros, acceso por teclado y formularios. Mantener el despliegue anterior como
punto de recuperación.

Supabase y Vercel ofrecen planes gratuitos suficientes para el lanzamiento inicial.
