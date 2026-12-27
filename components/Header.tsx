"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems, site } from "@/lib/site";

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <path
          d="M6 23V9h3.1l5.7 9.1L20.5 9H24v14h-3V14.7L16.2 23h-1.5L9.6 14.7V23H6z"
          fill="currentColor"
        />
        <path d="M6 26h20" stroke="#2f6bff" strokeWidth="1.6" />
      </svg>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [compact, setCompact] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    menuRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") menuRef.current?.removeAttribute("open");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => menuRef.current?.removeAttribute("open");
  const guidesCurrent =
    pathname === "/blog" || pathname === "/blog/" || pathname.startsWith("/blog/");

  return (
    <header className={compact ? "site-header is-compact" : "site-header"}>
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <BrandMark />
          <span>
            <span className="brand-name">{site.name}</span>
            <span className="brand-sub">Local & B2B lead generation</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === "/blog" && guidesCurrent ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link className="button" href="/#audit">
            Request audit
          </Link>
        </div>
        <details className="menu" ref={menuRef}>
          <summary>Menu</summary>
          <nav aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
            <Link href="/#audit" onClick={closeMenu}>
              Request audit
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
