"use client";

import Image from "next/image";

export default function AboutSection() {
  const skills = [
    { title: "Frontend", detail: "React, TypeScript, JavaScript, HTML/CSS" },
    { title: "Backend", detail: "C#, ASP.NET Core, Python" },
    { title: "Database", detail: "MSSQL, PostgreSQL, stored procedures" },
    {
      title: "OCR & AI Integration",
      detail: "Python OCR service, Swagger/OpenAPI",
    },
  ];

  const facts = [
    "5+ years experience",
    "B.Eng Computer Engineering, SUT (2021)",
    "Bangkok · Open to relocation / hybrid",
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-zinc-950 px-5 py-16 text-white sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
          01 — About Me
        </p>

        <h2 className="mt-4 text-3xl font-bold sm:text-4xl md:text-5xl">
          A little about me.
        </h2>

        <div className="mt-10 grid items-center gap-8 sm:mt-12 md:grid-cols-2 md:gap-10 lg:gap-12">
          {/* Image */}
          <div
            className="group relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 sm:h-[550px]"
          >
            <Image
              src="/assets/about-picture-profile.jpg"
              alt="profile picture"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Description */}
          <div className="min-w-0 rounded-2xl border border-white/10 p-5 sm:p-7 lg:p-8">
            <h3 className="text-2xl font-semibold">Software Engineer</h3>

            <p className="mt-4 leading-7 text-gray-400">
              {`I'm a software engineer with 5+ years of experience building web
              applications for the insurance industry. I work mainly with React
              and TypeScript on the front end, and C# (.NET) and Python on the
              back end.`}
            </p>
            <p className="mt-3 leading-7 text-gray-400">
              {`At Siam Smile Broker, I build claim systems used daily by internal
              staff and agents: connecting multi-step forms to REST APIs,
              speeding up data-heavy screens, and building services like an OCR
              pipeline that feeds AI workflows.`}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {skills.map((s) => (
                <div
                  key={s.title}
                  className="rounded-xl border border-white/10 p-4"
                >
                  <p className="text-sm font-medium text-white">{s.title}</p>
                  <p className="mt-1 text-xs text-gray-400">{s.detail}</p>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-1 text-sm text-gray-500">
              {facts.map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
