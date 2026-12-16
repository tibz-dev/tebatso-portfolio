export type SkillCategory = {
  id: string;
  label: string;
  items: string[];
};

export const SKILLS: SkillCategory[] = [
  { id: "languages", label: "Programming Languages", items: ["C#", "Java", "JavaScript", "TypeScript", "Python", "SQL", "HTML5", "CSS3"] },
  { id: "backend-architecture", label: "Backend & APIs", items: ["ASP.NET Core", "ASP.NET Web Forms", ".NET MAUI", "Entity Framework Core", "Spring Boot", "Node.js", "Express.js", "REST APIs", "JWT", "OAuth", "CQRS", "MediatR", "Clean Architecture", "AutoMapper", "JPA"] },
  { id: "frontend", label: "Frontend", items: ["Angular", "React", "Next.js", "Vite", "TypeScript", "Tailwind CSS", "PrimeNG", "Responsive Web Development"] },
  { id: "databases", label: "Databases", items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "SQLite"] },
  { id: "cloud-delivery", label: "Tools & DevOps", items: ["Git", "GitHub", "Azure DevOps", "Docker", "Swagger/OpenAPI", "Postman", "Vercel", "Render", "AWS EC2", "Linux/Ubuntu", "Nginx"] },
];

export const SOFT_SKILLS = [
  "Analytical Problem Solving",
  "Debugging Across Application Layers",
  "API Integration",
  "Agile Teamwork",
  "Independent Project Delivery",
  "Technical Documentation",
  "Client Communication",
];
