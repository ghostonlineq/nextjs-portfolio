"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MEDIA = {
  day: {
    poster: "/assets/hero-day-poster.jpg",
    video: "/assets/hero-day.mp4",
  },
  night: {
    poster: "/assets/hero-night-poster.png",
    video: "/assets/hero-night.mp4",
  },
};

const Hero = (): React.ReactElement => {
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  };
  const { poster: posterSrc } = MEDIA["night"];

  return (
    <section
      id="hero"
      className="relative isolate min-h-[560px] h-svh w-full overflow-hidden text-white bg-overlay-ink"
    >
      <div className="absolute inset-0 -z-20">
        {/* Background */}
        <Image
          src={posterSrc}
          alt="CodeBucks"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* overlay */}

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(108deg,rgba(15,15,12,0.78)_0%,rgba(15,15,12,0.58)_22%,rgba(15,15,12,0.32)_46%,rgba(15,15,12,0.32)_68%,rgba(15,15,12,0.32)_84%)]" />

      {/* Foreground */}
      <div className="relative z-20 flex h-full flex-col">
        <div className="h-6 shrink-0 sm:h-16 lg:h-20" />
        <div className="flex flex-1 items-center py-8 sm:py-12">
          <div className="mx-auto w-full max-w-[1480px] px-5 sm:px-10 lg:px-14">
            <div className="max-w-[640px]">
              <p className="caption-uppercase text-white/70">
                Software Engineer | Frontend Developer
              </p>
              <h1 className="mt-4 text-[clamp(2rem,9vw,4.25rem)] leading-[1.04] tracking-[-0.03em] sm:mt-5 sm:text-[clamp(2.75rem,6vw,4.25rem)]">
                Hi, I&apos;m <br />
                <span className="">{`Krekpon Dokkamklang`}</span>
                <br />
              </h1>
              <p className="mt-4 max-w-[560px] text-sm leading-[1.6] text-white/85 sm:mt-5 sm:text-lg">
                {` I build fast, reliable React and TypeScript web apps, with 5+
                years in insurance claim systems and OCR document processing.`}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap">
                <Button className="h-11 w-full rounded-md bg-amber-600 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-amber-500 focus-visible:ring-amber-400/40 sm:w-auto">
                  <Link
                    href="#about"
                    onClick={scrollTo("about")}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    View Selected Work <ArrowUpRightIcon size={16} />
                  </Link>
                </Button>

                <Button className="inline-flex h-11 w-full items-center justify-center rounded-md border border-white/30 bg-transparent px-5 py-3 text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:ring-white/40 backdrop-blur-[2px] sm:w-auto">
                  <Link
                    href="#contact"
                    onClick={scrollTo("contact")}
                    className="flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    Get in touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
