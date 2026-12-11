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
  };
  const { poster: posterSrc } = MEDIA["night"];

  return (
    <section className="relative isolate h-svh w-full overflow-hidden text-overlay-cream bg-overlay-ink">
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
        <div className="h-16 shrink-0 sm:h-20" />
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14  ">
            <div className="max-w-[640px]">
              <p className=" caption-uppercase text-overlay-cream/70">
                Software Engineer | Frontend Developer
              </p>
              <h1 className="mt-5 leading-[1.04] tracking-[-0.03em] text-[clamp(2.25rem,4.8vw,4.25rem)]">
                {/* Text won't be smaller than 2.25rem, won't be bigger than 4.25rem and 
                in between it scales on the screen width 4.8% */}
                Hi, I&apos;m <br />
                <span className="">{`Krekpon Dokkamklang`}</span>
                <br />
              </h1>
              <p className="mt-5 max-w-[560px] text-base leading-[1.6] text-overlay-cream/85 sm:text-lg">
                {` I build fast, reliable React and TypeScript web apps, with 5+
                years in insurance claim systems and OCR document processing.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="h-11 rounded-md bg-amber-600 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-amber-500 focus-visible:ring-amber-400/40">
                  <Link
                    href="#about"
                    onClick={scrollTo("about")}
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    View Selected Work <ArrowUpRightIcon size={16} />
                  </Link>
                </Button>

                <Button className="inline-flex h-11 items-center justify-center rounded-md border border-white/30 bg-transparent px-5 py-3 text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:ring-white/40 backdrop-blur-[2px]">
                  <Link
                    href="#work"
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
