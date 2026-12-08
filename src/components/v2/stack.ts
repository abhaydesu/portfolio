// what I work with, each in its brand colour. the logos themselves are in
// stack-logos.ts: they're only seen with the folder open (stack-word.tsx)
export type Tech = { id: string; name: string; color: string };

export const STACK: Tech[] = [
  { id: "react", name: "React", color: "#61DAFB" },
  { id: "nextjs", name: "Next.js", color: "#000000" },
  { id: "typescript", name: "TypeScript", color: "#3178C6" },
  { id: "javascript", name: "JavaScript", color: "#F7DF1E" },
  { id: "node", name: "Node.js", color: "#5FA04E" },
  { id: "express", name: "Express", color: "#000000" },
  { id: "tailwind", name: "Tailwind", color: "#06B6D4" },
  { id: "postgres", name: "Postgres", color: "#4169E1" },
  { id: "mongodb", name: "MongoDB", color: "#47A248" },
];
