export type ExperienceEntry = {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "restec",
    role: "Software Developer Intern",
    organization: "Restec Pty Ltd.",
    period: "Mar 2025 – Present",
    description:
      "Develop and maintain enterprise backend services and contribute to full-stack application development using ASP.NET Core, Angular and SQL Server.",
    highlights: [
      "Develop and maintain RESTful APIs and backend services using C#, ASP.NET Core and .NET 8.",
      "Contribute to Angular and TypeScript features integrated with .NET applications.",
      "Manage Entity Framework Core data models, relationships, migrations and persistence.",
      "Apply CQRS, MediatR and Clean Architecture patterns to maintainable application components.",
      "Integrate APIs, services and external SDKs; investigate defects and troubleshoot application issues.",
      "Participate in Agile development, code reviews, testing and Azure DevOps workflows.",
    ],
    tags: ["C#", "ASP.NET Core", ".NET 8", "Angular", "TypeScript", "Entity Framework Core", "SQL Server", "CQRS", "MediatR", "Clean Architecture", "Azure DevOps"],
  },
  {
    id: "freelance",
    role: "Freelance Software Developer",
    organization: "Independent Projects",
    period: "Feb 2025 – Present",
    description:
      "Deliver client websites, web applications and software products from requirements and development through testing, deployment and handover.",
    highlights: [
      "Build responsive websites and web applications with React, Next.js, TypeScript, HTML, CSS, JavaScript and PHP.",
      "Develop software products and REST APIs using C#/.NET, Java Spring Boot, Node.js/Express and SQL databases.",
      "Manage source control and production deployments with GitHub, Vercel and Render.",
      "Delivered websites for Nolly M Wayleave Services, All Things Hygiene and MAKH Safety Solutions.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Express.js", "C#", ".NET", "Spring Boot", "PHP", "GitHub", "Vercel", "Render"],
  },
];
