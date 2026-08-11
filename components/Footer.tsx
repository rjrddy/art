import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="section-tight"
      style={{ paddingBottom: "var(--s5)" }}
    >
      <div className="section__inner">
        <div className="glass panel-tight">
          <div className="row-between row-wrap">
            <div className="stack-tight">
              <span className="display" style={{ fontSize: "1rem" }}>
                Raj Reddy
              </span>
              <span style={{ color: "var(--ink-3)", fontSize: "0.75rem" }}>
                Photographer &amp; cinematographer
              </span>
            </div>

            <div className="row row-wrap" style={{ gap: "var(--s4)" }}>
              <Link href="/photography" className="link">
                Photography
              </Link>
              <Link href="/cinematography" className="link">
                Cinematography
              </Link>
              <Link href="/about" className="link">
                About
              </Link>
            </div>

            <div className="row row-wrap" style={{ gap: "var(--s4)" }}>
              <a href="mailto:shrirajreddy20@gmail.com" className="link">
                Email
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                Instagram
              </a>
              <a
                href="https://vimeo.com"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                Vimeo
              </a>
            </div>
          </div>
          <div
            className="row-between"
            style={{
              marginTop: "var(--s4)",
              paddingTop: "var(--s3)",
              borderTop: "1px solid var(--glass-line)",
              color: "var(--ink-3)",
              fontSize: "0.75rem",
            }}
          >
            <span>© {new Date().getFullYear()} Raj Reddy</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
