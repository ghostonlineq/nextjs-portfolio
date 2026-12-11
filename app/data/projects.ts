export type Project = {
  title: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  visibility: "private" | "public";
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  //NOTE - This is a private project from my work at company, It can not be shared public
  {
    title: "Claim Agent & SMI",
    role: "Front-End Developer",
    summary:
      "Web apps used daily by internal staff and agents to process insurance claims.",
    highlights: [
      "Built responsive, data-heavy screens with React and TypeScript.",
      "Connected multi-step claim forms to REST APIs using typed interfaces.",
      "Improved rendering and state management so daily claim processing is faster.",
    ],
    stack: ["React", "TypeScript", "REST API"],
    visibility: "private",
  },
  {
    title: "OCR API & Integration",
    role: "Software Developer",
    summary:
      "A Python service that extracts text from uploaded claim documents for AI workflows.",
    highlights: [
      "Built the OCR processing back end in Python.",
      "Documented the service with Swagger/OpenAPI so other teams can integrate easily.",
    ],
    stack: ["Python", "FastAPI", "OCR", "Swagger/OpenAPI"],
    visibility: "private",
  },
  {
    title: "ClaimPayBack",
    role: "Backend Developer",
    summary: "Back-end services for the insurance claim refund system.",
    highlights: [
      "Implemented business logic in C# on .NET.",
      "Wrote stored procedures and SQL queries on MSSQL and PostgreSQL for refund data.",
    ],
    stack: ["C#", ".NET", "MSSQL", "PostgreSQL"],
    visibility: "private",
  },

  //NOTE - This Current Portfolio Project I make for leaning Next.js, TypeScript, Tailwind Css and Use Vercel for deployment.
  {
    title: "This Portfolio",
    role: "Design & Development",
    summary: "My personal site, built from scratch and deployed on Vercel.",
    highlights: [
      "Responsive layout with smooth in-page navigation.",
      "Optimized images and accessible, semantic markup.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    visibility: "public",
    liveUrl: "https://nextjs-portfolio-three-blond.vercel.app/",
    repoUrl: "https://github.com/ghostonlineq/nextjs-portfolio",
  },
];
