"use client";
import Link from "next/link";
import { useAcademicData } from "@/components/AcademicDataProvider";
import { DataStatus } from "@/components/DataStatus";
export default function CurriculumPage() {
  const { profile, timeline, publications } = useAcademicData();
  return (
    <main id="contenido" className="print-cv">
      <DataStatus />
      <div className="no-print flex flex-wrap gap-4 mb-10">
        <Link className="secondary-action" href="/">
          Volver al sitio
        </Link>
        <button
          type="button"
          className="primary-action"
          onClick={() => window.print()}
        >
          Imprimir o guardar como PDF
        </button>
      </div>
      <h1>{profile.name}</h1>
      <p className="hero-role">{profile.role}</p>
      <p>
        {profile.institution} · {profile.location}
      </p>
      <p>{profile.email}</p>
      <h2>Perfil académico</h2>
      <p className="mt-4">{profile.summary}</p>
      <p className="mt-4">{profile.interests.join(" · ")}</p>
      <h2>Trayectoria</h2>
      {timeline.map((item) => (
        <article key={item.id}>
          <p>
            <strong>
              {item.year} · {item.title}
            </strong>
          </p>
          <p>{item.description}</p>
        </article>
      ))}
      <h2>Publicaciones</h2>
      {publications
        .filter((p) => p.status !== "Borrador")
        .map((item) => (
          <article key={item.id}>
            <p>
              <strong>{item.title}</strong> ({item.year})
            </p>
            <p>
              {item.authors} · {item.venue}
            </p>
          </article>
        ))}
    </main>
  );
}
