import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { getPhotos } from "@/lib/photos";

export default function Home() {
  const photos = getPhotos();
  const featured = photos
    .filter((p) => !p.name.toLowerCase().includes("wallpaper"))
    .slice(0, 3);

  return (
    <>
      <Reveal />

      {/* Hero — text sits directly on the photo with halo, no glass */}
      <section
        className="section"
        style={{ paddingTop: "var(--s7)", paddingBottom: "var(--s7)" }}
      >
        <div className="section__inner">
          <div className="reveal">
            <span className="eyebrow text-halo">Portfolio · 2026</span>
            <h1
              className="display text-halo"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                margin: "var(--s3) 0 var(--s4)",
                fontWeight: 500,
              }}
            >
              Photography &amp;{" "}
              <em style={{ color: "var(--ink-2)" }}>cinematography</em>
              <br />
              by Raj Reddy.
            </h1>
            <p className="lead text-halo">
              Selected stills and short films. Personal work, editorial
              commissions, and the occasional experiment.
            </p>

            <div
              className="row row-wrap"
              style={{ marginTop: "var(--s5)", gap: "var(--s2)" }}
            >
              <Link href="/photography" className="btn btn-primary">
                See photography →
              </Link>
              <Link href="/cinematography" className="btn btn-ghost">
                Watch reel
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Photography teaser — glass panel with 3 photos */}
      <section className="section-tight">
        <div className="section__inner">
          <div className="glass panel reveal">
            <div
              className="row-between"
              style={{ marginBottom: "var(--s4)" }}
            >
              <div>
                <span className="eyebrow">01 · Photography</span>
                <h2 className="section__title" style={{ marginTop: "var(--s2)" }}>
                  Recent frames
                </h2>
              </div>
              <Link href="/photography" className="link">
                All {photos.length} →
              </Link>
            </div>

            <div className="grid grid-3">
              {featured.map((p) => (
                <Link
                  key={p.src}
                  href="/photography"
                  style={{
                    display: "block",
                    overflow: "hidden",
                    border: "1px solid var(--glass-line)",
                  }}
                >
                  <Image
                    src={p.src}
                    alt={p.name}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 720px) 33vw, 100vw"
                    style={{ display: "block", width: "100%", height: "auto" }}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cinematography teaser */}
      <section className="section-tight">
        <div className="section__inner">
          <div className="glass panel reveal">
            <div
              className="row-between"
              style={{ marginBottom: "var(--s4)" }}
            >
              <div>
                <span className="eyebrow">02 · Cinematography</span>
                <h2 className="section__title" style={{ marginTop: "var(--s2)" }}>
                  Motion
                </h2>
              </div>
              <Link href="/cinematography" className="link">
                Watch reel →
              </Link>
            </div>
            <Link
              href="/cinematography"
              style={{
                display: "grid",
                placeItems: "center",
                aspectRatio: "16 / 9",
                border: "1px solid var(--glass-line)",
                color: "var(--ink-2)",
                textDecoration: "none",
                transition: "border-color 0.2s ease, color 0.2s ease",
              }}
            >
              <span className="eyebrow">Reel — 2026</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section-tight">
        <div className="section__inner">
          <div className="glass panel reveal">
            <span className="eyebrow">03 · Contact</span>
            <h2 className="section__title" style={{ marginTop: "var(--s2)" }}>
              Let&apos;s make something.
            </h2>
            <p className="section__lede">
              Available for editorial, documentary, and brand work worldwide.
            </p>
            <div
              className="row row-wrap"
              style={{ marginTop: "var(--s4)", gap: "var(--s2)" }}
            >
              <a href="mailto:shrirajreddy20@gmail.com" className="btn btn-primary">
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
      </section>
    </>
  );
}
