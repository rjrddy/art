import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Cinematography — Raj Reddy",
};

const reels = [
  { id: "01", title: "Reel — 2026", role: "Director · DP", year: "2026", aspect: "16 / 9" },
  { id: "02", title: "Untitled short", role: "Cinematographer", year: "2025", aspect: "2.39 / 1" },
  { id: "03", title: "Music video", role: "DP · Editor", year: "2024", aspect: "4 / 5" },
  { id: "04", title: "Brand film", role: "DP", year: "2023", aspect: "16 / 9" },
];

export default function CinematographyPage() {
  return (
    <>
      <Reveal />

      <section
        className="section-tight"
        style={{ paddingTop: "var(--s7)" }}
      >
        <div className="section__inner">
          <div className="reveal">
            <span className="eyebrow text-halo">
              Reel · {reels.length} films
            </span>
            <h1
              className="display text-halo"
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.015em",
                margin: "var(--s3) 0 var(--s3)",
                fontWeight: 500,
              }}
            >
              Cinematography
            </h1>
            <p className="lead text-halo">
              Selected motion work — narrative shorts, music videos, brand
              films.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: "var(--s4)" }}>
        <div className="section__inner">
          <div className="stack" style={{ gap: "var(--s5)" }}>
            {reels.map((r) => (
              <article key={r.id} className="glass panel reveal">
                <div
                  className="row-between"
                  style={{ marginBottom: "var(--s4)" }}
                >
                  <div className="stack-tight">
                    <span className="eyebrow">
                      {r.id} · {r.year}
                    </span>
                    <h3
                      className="display"
                      style={{
                        margin: 0,
                        fontSize: "1.5rem",
                        fontWeight: 500,
                      }}
                    >
                      {r.title}
                    </h3>
                    <span style={{ color: "var(--ink-2)", fontSize: "0.8125rem" }}>
                      {r.role}
                    </span>
                  </div>
                  <span
                    className="eyebrow"
                    style={{ color: "var(--ink-2)" }}
                  >
                    {r.aspect}
                  </span>
                </div>

                <div
                  style={{
                    display: "grid",
                    placeItems: "center",
                    aspectRatio: r.aspect.replace(" / ", " / "),
                    border: "1px solid var(--glass-line)",
                    color: "var(--ink-3)",
                  }}
                >
                  <span className="eyebrow">Plate — {r.aspect}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
