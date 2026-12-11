import { projects } from "@/app/data/projects";
import { ArrowUpRightIcon, LockSimpleIcon } from "@phosphor-icons/react/ssr";
import React from "react";

const linkClass =
  "inline-flex items-center gap-1 text-sm font-medium text-amber-500 transition-colors hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 rounded";

const Projects = (): React.ReactElement => {
  return (
    <section
      id="projects"
      className="scroll-mt-20 mx-auto bg-zinc-950 px-5 py-16 text-white sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          02 — PROJECTS
        </p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Selected work.
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-gray-400">
          Most of my work is on internal company systems, so the code is
          private. Here is what I built and the tech behind it.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex min-w-0 flex-col rounded-2xl border border-white/10 p-5 sm:p-7 lg:p-8"
            >
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-cyan-400">{p.role}</p>
                </div>

                {p.visibility === "private" && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                    <LockSimpleIcon size={12} aria-hidden="true" />
                    Company project
                  </span>
                )}
              </div>

              <p className="mt-4 leading-7 text-gray-400">{p.summary}</p>

              <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-400">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span aria-hidden="true" className="text-amber-500">
                      •
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-md border border-white/10 px-3 py-1 text-xs text-gray-300"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              {(p.liveUrl || p.repoUrl) && (
                <div className="mt-6 flex gap-5">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Live site{" "}
                      <ArrowUpRightIcon size={14} aria-hidden="true" />
                    </a>
                  )}
                  {p.repoUrl && (
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Source code{" "}
                      <ArrowUpRightIcon size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
