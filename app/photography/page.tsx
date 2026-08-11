import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { getPhotos } from "@/lib/photos";

export const metadata = {
  title: "Photography — Raj Reddy",
};

export default function PhotographyPage() {
  const photos = getPhotos();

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
              Archive · {photos.length} frames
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
              Photography
            </h1>
            <p className="lead text-halo">
              Ongoing personal work — street, portrait, landscape. Click any
              frame to expand.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-tight"
        style={{ paddingTop: "var(--s4)" }}
      >
        <div className="section__inner">
          <div className="glass panel reveal">
            <Gallery photos={photos} />
          </div>
        </div>
      </section>
    </>
  );
}
