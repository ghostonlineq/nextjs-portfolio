"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";

const LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const CV_PATH = "/Krekpon-Dokkhaemklang-CV.pdf"; // put the file in /public

const Navbar = (): React.ReactElement => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("hero");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  // Glass darkening + active section, handled in one scroll listener
  useEffect(() => {
    const ids = LINKS.map((l) => l.id);

    const update = () => {
      setScrolled(window.scrollY > 24);

      // At the very bottom of the page, the last section is active
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActive(ids[ids.length - 1]);
        return;
      }

      // Otherwise: the last section whose top has passed the 40% line
      const line = window.innerHeight * 0.4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const linkClass = (id: string) =>
    `rounded px-1 text-sm transition-colors hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
      active === id ? "text-white" : "text-white/70 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled || open
          ? "border-white/10 bg-black/50"
          : "border-transparent bg-black/20"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <Button
          type="button"
          onClick={() => scrollTo("hero")}
          className="rounded text-sm font-semibold tracking-wide text-white hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          Krekpon
        </Button>

        {/* Desktop */}
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <Button
                type="button"
                onClick={() => scrollTo(l.id)}
                className={linkClass(l.id)}
                aria-current={active === l.id ? "true" : undefined}
              >
                {l.label}
              </Button>
            </li>
          ))}
          <li>
            <Link
              href={CV_PATH}
              download
              className="inline-flex h-9 items-center rounded-md border border-white/30 px-4 text-sm font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              Download CV
            </Link>
          </li>
        </ul>

        {/* Mobile toggle */}
        <Button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded p-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 md:hidden"
        >
          {open ? <XIcon size={22} /> : <ListIcon size={22} />}
        </Button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul
          id="mobile-menu"
          className="space-y-1 border-t border-white/10 px-6 py-4 md:hidden"
        >
          {LINKS.map((l) => (
            <li key={l.id}>
              <Button
                type="button"
                onClick={() => scrollTo(l.id)}
                aria-current={active === l.id ? "true" : undefined}
                className={`block rounded py-2 text-base ${
                  active === l.id
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {l.label}
              </Button>
            </li>
          ))}
          <li>
            <Link
              href={CV_PATH}
              download
              className="mt-2 inline-flex h-10 items-center rounded-md border border-white/30 px-4 text-sm font-medium text-white"
            >
              Download CV
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
