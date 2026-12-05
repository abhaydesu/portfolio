export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: { name: string; href: string }[];
  isCurrent: boolean;
  isBlur?: boolean;
}

export const experiences: Experience[] = [
  {
    isCurrent: false,
    company: "Seeqlo",
    position: "Frontend Developer Intern",
    location: "Canada (Remote)",
    image: "/experience/seeqlo-logo.png",
    description: [
      "Led *end-to-end UI/UX redesign* of the platform, implementing a modern, responsive interface with dynamic theming and consistent slide styling.",
      "Engineered *core product improvements* including presentation history with caching, credit-based usage system with dynamic messaging, and PPT export with SVG-based icon rendering.",
      "Resolved *critical state management* and persistence issues (data loss on refresh, routing inconsistencies, scaling/render mismatches), significantly improving reliability and user experience.",
    ],
    startDate: "Dec 2025",
    endDate: "March 2026",
    technologies: [
      {
        name: "React",
        href: "https://react.dev/",
      },
      {
        name: "JavaScript",
        href: "https://javascript.com/",
      },
      {
        name: "Tailwind CSS",
        href: "https://tailwindcss.com/",
      },
    ],
    website: "https://seeqlo.com",
    linkedin: "https://www.linkedin.com/company/seeqlo/",
  },
];
