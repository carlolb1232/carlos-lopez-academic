"use client";
import { BookOpen, FileText, MapPin } from "lucide-react";
import { useAcademicData } from "@/components/AcademicDataProvider";
export function Hero() {
  const { profile, courses, publications, loading } = useAcademicData();
  return (
    <section className="academic-hero border-b border-ink/10">
      <div className="section-shell hero-layout">
        <div>
          <p className="hero-institution">{profile.institution}</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#cursos">
              <BookOpen size={18} />
              Explorar cursos
            </a>
            <a className="secondary-action" href="#publicaciones">
              <FileText size={18} />
              Consultar publicaciones
            </a>
          </div>
          <p className="hero-location">
            <MapPin size={16} />
            {profile.location}
          </p>
        </div>
        <aside
          className="hero-directory"
          aria-label="Accesos al contenido académico"
        >
          <h2>
            Un espacio para aprender
            <br />y compartir conocimiento.
          </h2>
          <p>
            Materiales de clase, investigación y conversaciones organizados para
            encontrar lo que necesitas.
          </p>
          <a href="#cursos">
            <span>Cursos y materiales</span>
            <strong>{loading ? "…" : courses.length}</strong>
          </a>
          <a href="#publicaciones">
            <span>Publicaciones registradas</span>
            <strong>
              {loading
                ? "…"
                : publications.filter((p) => p.status !== "Borrador").length}
            </strong>
          </a>
          <a href="#foros">
            <span>Comunidad académica</span>
            <span>Ver foros</span>
          </a>
          <small>
            La consulta es pública. Ingresa a tu cuenta para participar.
          </small>
        </aside>
      </div>
    </section>
  );
}
