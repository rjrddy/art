"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/photography", label: "Photography" },
  { href: "/cinematography", label: "Cinematography" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="pill-nav" aria-label="Primary">
      <div className="pill-nav__inner">
        <Link href="/" className="pill-nav__brand">
          Raj Reddy
        </Link>
        {links.map((l) => {
          const active =
            pathname === l.href ||
            (l.href !== "/" && pathname.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              className="pill-nav__link"
              aria-current={active ? "page" : undefined}
            >
              {l.label}
            </Link>
          );
        })}
        <a href="mailto:shrirajreddy20@gmail.com" className="pill-nav__cta">
          Contact
        </a>
      </div>
    </nav>
  );
}
