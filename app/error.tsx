"use client";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="contenido" className="section-shell py-20">
      <h1 className="text-3xl font-semibold">No pudimos cargar esta página</h1>
      <p className="my-6">
        Tus datos guardados no han cambiado. Intenta cargarla de nuevo.
      </p>
      <button className="primary-action" onClick={reset}>
        Volver a intentar
      </button>
    </main>
  );
}
