export type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Developer",
    company: "Siam Smile Broker (Thailand) Co., Ltd.",
    period: "Aug 2021 – Present",
    bullets: [
      "Developed and maintained internal and agent-facing web applications for the insurance claim system using React, TypeScript, and JavaScript.",
      "Built and integrated RESTful APIs with C# (ASP.NET) and Python, and maintained legacy VB.NET modules.",
      "Wrote SQL queries and stored procedures on MSSQL and PostgreSQL to fetch, validate, and update claim data.",
      "Worked with UX/UI designers, BAs, and QA to clarify requirements, ship new features, and fix production issues.",
    ],
  },
];
