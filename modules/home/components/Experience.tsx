import React from "react";
import { experience } from "@/app/data/experience";

const Experience = (): React.ReactElement => {
  return (
    <section
      id="experience"
      className="scroll-mt-20 px-5 py-16 bg-zinc-950 text-white sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          03 — EXPERIENCE
        </p>
        <h2 className="mt-2 text-4xl font-bold text-white">
          Where I&apos;ve worked.
        </h2>

        <ol className="mt-12 space-y-8 border-l border-white/10 pl-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-amber-500"
              />
              <p className="text-sm text-gray-500">{job.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-white">
                {job.role}
              </h3>
              <p className="text-sm text-cyan-400">{job.company}</p>

              <ul className="mt-4 max-w-3xl space-y-2 text-sm leading-6 text-gray-400">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden="true" className="text-amber-500">
                      •
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
