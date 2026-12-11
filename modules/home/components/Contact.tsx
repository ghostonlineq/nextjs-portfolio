import React from "react";
import EmailMenu from './EmailMenu';

const EMAIL = "layfon2002@gmail.com";
const GITHUB = "https://github.com/ghostonlineq"; // replace
const CV_PATH = "/Krekpon-Dokkhaemklang-CV.pdf"; // put the file in /public

const Contact = (): React.ReactElement => {
  return (
    <section
      id="contact"
      className=" scroll-mt-20 bg-zinc-950 px-6 py-20 text-white sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold tracking-widest text-cyan-400">
          04 — CONTACT
        </p>
        <h2 className="mt-2 text-4xl font-bold text-white">
          Let&apos;s work together.
        </h2>

        <div className="mt-8 max-w-2xl rounded-2xl border border-white/10 p-8">
          <p className="leading-7 text-gray-400">
            I&apos;m open to frontend and full-stack roles (React, TypeScript,
            .NET, Python). Based in Bangkok, available for hybrid or relocation.
            The fastest way to reach me is email.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <EmailMenu />
            <a
              href={CV_PATH}
              download
              className="inline-flex h-11 items-center justify-center rounded-md border border-white/30 px-5 text-sm font-medium text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              Download CV
            </a>
          </div>

          <ul className="mt-6 flex gap-6 text-sm text-gray-400">
            <li>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
            </li>
            <li className="text-gray-500">{EMAIL}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
