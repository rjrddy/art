"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Film, Home, Mail, User } from "lucide-react";

const links = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/photography", label: "Photography", Icon: Camera },
  { href: "/cinematography", label: "Cinematography", Icon: Film },
  { href: "/about", label: "About", Icon: User },
];

const STROKE = 1.5;
const SIZE = 18;

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="rail-nav" aria-label="Primary">
      <div className="rail-nav__inner">
        <Link href="/" className="rail-nav__brand" aria-label="Raj Reddy — home">
          R
          <span className="rail-nav__label">Raj Reddy</span>
        </Link>

        {links.map(({ href, label, Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="rail-nav__link"
              aria-current={active ? "page" : undefined}
              aria-label={label}
            >
              <Icon size={SIZE} strokeWidth={STROKE} />
              <span className="rail-nav__label">{label}</span>
            </Link>
          );
        })}

        <a
          href="mailto:shrirajreddy20@gmail.com"
          className="rail-nav__cta"
          aria-label="Email Raj"
        >
          <Mail size={SIZE} strokeWidth={STROKE} />
          <span className="rail-nav__label">Contact</span>
        </a>
      </div>
    </nav>
  );
}
