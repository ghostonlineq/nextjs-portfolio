import { Button } from "@base-ui/react";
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
    poster: "/assets/hero-night-poster.jpg",
    video: "/assets/hero-night.mp4",
  },
};

const Hero = (): React.ReactElement => {
  const { poster: posterSrc } = MEDIA["night"];

  return (
    <section className="relative h-svh w-full overflow-hidden">
      <div>
        <Image
          src={posterSrc}
          alt="CodeBucks"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        <div className="h-16 shrink-0 sm:h-20" />
        <div className="flex flex-1 items-center">
          <div className="max-auto w-full max-w-[1480px] px-6 sm:px-10 lg:px-14  ">
            <div className="max-w-[640px]">
              <p className=" caption-uppercase text-overlay-cream/70">
                Software Engineer | Frontend Developer
              </p>
              <h1>
                {`Hi I'm`} <br />
                <span className="text-cyan-400">{`Krekpon Dokkhaemklang`}</span>
                <br />
              </h1>
              <p>
                {`I'm a passionate software engineer with a focus on frontend development.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="rounded-full bg-amber-600 px-5 py-3">
                  <Link
                    href="work"
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    View Selected Work <ArrowUpRightIcon size={16} />
                  </Link>
                </Button>

                <Button className="rounded-4xl bg-amber-600 px-5 py-3">
                  <Link
                    href="work"
                    className="flex items-center gap-2 whitespace-nowrap"
                  >
                    Get in touch <ArrowUpRightIcon size={16} />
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
