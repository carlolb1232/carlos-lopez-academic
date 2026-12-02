"use client";
import { Search } from "lucide-react";
import { useState } from "react";
import { useAcademicData } from "@/components/AcademicDataProvider";
import { matchesSearch } from "@/lib/catalog";
export function PublicationsSection() {
  const { publications, loading } = useAcademicData();
  const [query, setQuery] = useState(""),
    [type, setType] = useState("");
  const visible = publications.filter(
    (p) => p.status.toLowerCase() !== "borrador",
  );
  const types = [...new Set(visible.map((p) => p.type))];
  const results = visible.filter(
    (p) =>
      (!type || p.type === type) &&
      matchesSearch(query, p.title, p.authors, p.year, p.venue),
  );
  return (
    <section
      className="bg-white py-20"
      id="publicaciones"
      aria-labelledby="publications-title"
    >
      <div className="section-shell">
        <div className="section-intro">
          <div>
            <h2 id="publications-title">Publicaciones</h2>
            <p>
              Artículos, ponencias e informes. Busca por título, autor o año.
            </p>
          </div>
        </div>
        <div className="catalog-toolbar">
          <label className="search-field">
            <Search size={18} />
            <span className="sr-only">Buscar publicación</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Título, autor o año"
            />
          </label>
          <label className="type-filter">
            <span>Tipo de publicación</span>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Todos los tipos</option>
              {types.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="catalog-count" role="status">
          {loading
            ? "Cargando publicaciones…"
            : `${results.length} ${results.length === 1 ? "publicación" : "publicaciones"}`}
        </p>
        <div className="publication-list">
          {results.map((p) => (
            <article className="publication-entry" key={p.id}>
              <span className="publication-year">{p.year}</span>
              <div>
                <p className="publication-type">
                  {p.type} · {p.venue}
                </p>
                <h3>{p.title}</h3>
                <p>{p.authors}</p>
              </div>
              <span className="status-label">{p.status}</span>
            </article>
          ))}
        </div>
        {!results.length && !loading && (
          <div className="empty-state">
            <h3>No hay publicaciones que coincidan</h3>
            <p>Cambia la búsqueda o selecciona otro tipo.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setType("");
              }}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
