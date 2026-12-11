"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const EMAIL = "layfon2002@gmail.com";
const SUBJECT = "Opportunity for Software Engineer role";
const BODY = "";

const to = encodeURIComponent(EMAIL);
const subject = encodeURIComponent(SUBJECT);
const body = encodeURIComponent(BODY);

const OPTIONS = [
  {
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`,
    external: true,
  },
  {
    label: "Outlook",
    href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`,
    external: true,
  },
  {
    label: "Yahoo Mail",
    href: `https://compose.mail.yahoo.com/?to=${to}&subject=${subject}&body=${body}`,
    external: true,
  },
  {
    label: "Default mail app",
    href: `mailto:${EMAIL}?subject=${subject}&body=${body}`,
    external: false,
  },
];

const itemClass =
  "block w-full rounded px-3 py-2 text-left text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50";

const GAP = 8; // space between button and menu
const EDGE = 16; // space kept between menu and viewport edge

const EmailMenu = (): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [maxHeight, setMaxHeight] = useState<number | undefined>(undefined);
  const ref = useRef<HTMLDivElement>(null);

  // Measure available space so the list scrolls inside itself, not the page
  useLayoutEffect(() => {
    if (!open || !ref.current) return;

    const measure = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - GAP - EDGE;
      const above = rect.top - GAP - EDGE;
      const up = below < 220 && above > below;

      setOpenUp(up);
      setMaxHeight(Math.max(120, up ? above : below));
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [open]);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the email is shown as text elsewhere on the page
    }
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-amber-600 px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
      >
        Email me
        <ArrowUpRightIcon size={16} aria-hidden="true" />
      </button>

      {open && (
        <ul
          style={{ maxHeight }}
          className={`absolute left-0 z-30 w-56 space-y-1 overflow-y-auto overscroll-contain scroll-smooth rounded-xl border border-white/10 bg-black/80 p-2 backdrop-blur-md ${
            openUp ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {OPTIONS.map((o) => (
            <li key={o.label}>
              <a
                href={o.href}
                target={o.external ? "_blank" : undefined}
                rel={o.external ? "noopener noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className={itemClass}
              >
                {o.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className={itemClass}
            >
              {copied ? "Copied!" : "Copy email address"}
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};

export default EmailMenu;
