"use client";
import { useAcademicData } from "./AcademicDataProvider";
export function DataStatus() {
  const { error, loading, mode, refreshData } = useAcademicData();
  if (error)
    return (
      <div className="data-status" role="alert">
        <div className="section-shell">
          <p>
            No se pudo conectar o guardar el cambio. La información puede no
            estar actualizada; los cambios sin confirmar no se consideran
            guardados.
          </p>
          <button
            type="button"
            onClick={() => void refreshData().catch(() => {})}
          >
            Volver a intentar
          </button>
        </div>
      </div>
    );
  if (loading)
    return (
      <div className="data-status" role="status">
        <div className="section-shell">Cargando información académica…</div>
      </div>
    );
  if (mode === "local")
    return (
      <div className="data-status">
        <div className="section-shell">
          Vista de demostración local. El contenido de muestra no está conectado
          al sitio publicado.
        </div>
      </div>
    );
  return null;
}
