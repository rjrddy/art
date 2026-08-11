import Image from "next/image";
import Reveal from "@/components/Reveal";
import { getPhotos } from "@/lib/photos";

export const metadata = {
  title: "About — Raj Reddy",
};

export default function AboutPage() {
  const photos = getPhotos();
  const portrait = photos[0];

  return (
    <>
      <Reveal />

      <section
        className="section-tight"
        style={{ paddingTop: "var(--s7)" }}
      >
        <div className="section__inner">
          <div className="reveal">
            <span className="eyebrow text-halo">About</span>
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
              Raj Reddy
            </h1>
            <p className="lead text-halo">
              A photographer and cinematographer, working across personal
              projects, editorial commissions, and short films.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: "var(--s4)" }}>
        <div className="section__inner">
          <div className="glass panel reveal">
            <div
              className="grid grid-2"
              style={{ gap: "var(--s6)", alignItems: "start" }}
            >
              {portrait && (
                <figure
                  style={{
                    margin: 0,
                    border: "1px solid var(--glass-line)",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={portrait.src}
                    alt="Portrait"
                    width={portrait.width}
                    height={portrait.height}
                    sizes="(min-width: 720px) 40vw, 100vw"
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                    }}
                  />
                </figure>
              )}

              <div className="stack">
                <p style={{ margin: 0, color: "var(--ink)" }}>
                  Interested in mood, texture, and the quiet moments in
                  between the main action. Digital and 35mm film, natural
                  light, primes.
                </p>
                <p style={{ margin: 0, color: "var(--ink-2)" }}>
                  Available for editorial, documentary, and brand work
                  worldwide.
                </p>

                <div
                  className="grid grid-2"
                  style={{
                    gap: "var(--s4)",
                    marginTop: "var(--s3)",
                    paddingTop: "var(--s4)",
                    borderTop: "1px solid var(--glass-line)",
                  }}
                >
                  <div className="stack-tight">
                    <span className="eyebrow">Services</span>
                    <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                      <li>Photography</li>
                      <li>Cinematography</li>
                      <li>Direction</li>
                      <li>Color &amp; edit</li>
                    </ul>
                  </div>
                  <div className="stack-tight">
                    <span className="eyebrow">Gear</span>
                    <ul
                      style={{
                        margin: 0,
                        padding: 0,
                        listStyle: "none",
                        color: "var(--ink-2)",
                      }}
                    >
                      <li>Fujifilm X-T4 · XF 18-55</li>
                      <li>Canon AE-1 · FD 50 f/1.8</li>
                      <li>Prime glass · natural light</li>
                    </ul>
                  </div>
                </div>

                <div
                  className="row row-wrap"
                  style={{
                    marginTop: "var(--s3)",
                    gap: "var(--s2)",
                  }}
                >
                  <a
                    href="mailto:shrirajreddy20@gmail.com"
                    className="btn btn-primary"
                  >
                    shrirajreddy20@gmail.com
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
