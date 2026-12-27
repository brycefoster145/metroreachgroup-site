"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function StickyAudit() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.querySelector(".hero, .page-hero");
      const audit = document.getElementById("audit");
      const pastHero = hero
        ? hero.getBoundingClientRect().bottom <= 8
        : window.scrollY > 160;
      let auditInView = false;
      if (audit) {
        const rect = audit.getBoundingClientRect();
        auditInView = rect.top < 0.92 * window.innerHeight && rect.bottom > 72;
      }
      setVisible(pastHero && !auditInView);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="sticky-audit">
      <Link href="/#audit">Request a written audit</Link>
    </div>
  );
}
