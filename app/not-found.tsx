import Link from "next/link";
export default function NotFound() {
  return (
    <main id="contenido" className="section-shell py-20">
      <h1 className="text-3xl font-semibold">Esta página no está disponible</h1>
      <p className="my-6">
        Puedes volver al perfil y consultar los cursos y publicaciones.
      </p>
      <Link className="primary-action" href="/">
        Volver al sitio
      </Link>
    </main>
  );
}
