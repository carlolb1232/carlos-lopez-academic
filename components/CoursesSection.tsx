"use client";
import { FileText, FolderOpen, Search } from "lucide-react";
import { useState } from "react";
import { useAcademicData } from "@/components/AcademicDataProvider";
import { matchesSearch, safeResourceUrl } from "@/lib/catalog";
export function CoursesSection() {
  const { courseFiles, courses, loading } = useAcademicData();
  const [status, setStatus] = useState("Todos"),
    [query, setQuery] = useState("");
  const filtered = courses.filter(
    (c) =>
      (status === "Todos" || c.status === status) &&
      matchesSearch(query, c.name, c.code, c.period, c.description),
  );
  return (
    <section
      className="bg-paper py-20"
      id="cursos"
      aria-labelledby="courses-title"
    >
      <div className="section-shell">
        <div className="section-intro">
          <div>
            <h2 id="courses-title">Cursos y materiales</h2>
            <p>
              Encuentra tu curso, consulta las lecturas y recupera materiales de
              ciclos anteriores.
            </p>
          </div>
        </div>
        <div className="catalog-toolbar">
          <div
            className="filter-group"
            role="group"
            aria-label="Estado de los cursos"
          >
            {[
              ["Todos", "Todos"],
              ["Actual", "Actuales"],
              ["Historico", "Históricos"],
            ].map(([value, label]) => (
              <button
                type="button"
                key={value}
                aria-pressed={status === value}
                onClick={() => setStatus(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="search-field">
            <Search size={18} />
            <span className="sr-only">Buscar curso</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nombre, código o periodo"
              type="search"
            />
          </label>
        </div>
        <p className="catalog-count" role="status">
          {loading
            ? "Cargando cursos…"
            : `${filtered.length} ${filtered.length === 1 ? "curso" : "cursos"}`}
        </p>
        <div className="course-catalog">
          {filtered.map((course) => {
            const files = courseFiles.filter(
              (f) => f.courseCode === course.code && f.visibility === "Publico",
            );
            return (
              <article className="course-entry" key={course.code}>
                <div className="course-meta">
                  <span>
                    {course.code} · {course.period}
                  </span>
                  <span className="status-label">
                    {course.status === "Historico" ? "Histórico" : "Actual"}
                  </span>
                </div>
                <h3>{course.name}</h3>
                <p>{course.description}</p>
                <details className="material-list">
                  <summary>
                    <FolderOpen size={18} />
                    Materiales públicos <span>{files.length}</span>
                  </summary>
                  {files.length ? (
                    <ul>
                      {files.map((file) => {
                        const url = safeResourceUrl(file.fileUrl);
                        return (
                          <li key={file.id}>
                            <FileText size={16} />
                            <div>
                              {url ? (
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {file.title}
                                  <span className="sr-only">
                                    {" "}
                                    (abre en otra pestaña)
                                  </span>
                                </a>
                              ) : (
                                <span>{file.title}</span>
                              )}
                              <small>
                                {file.type}
                                {url ? "" : " · Archivo aún no disponible"}
                              </small>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p>Este curso todavía no tiene materiales públicos.</p>
                  )}
                </details>
              </article>
            );
          })}
        </div>
        {!filtered.length && !loading && (
          <div className="empty-state">
            <h3>No encontramos cursos con esos criterios</h3>
            <p>Prueba otro nombre o consulta todos los periodos.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setStatus("Todos");
              }}
            >
              Mostrar todos los cursos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
