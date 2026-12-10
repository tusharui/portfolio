"use client";

import {
  useMemo,
  useState,
  type CSSProperties,
  type ComponentType,
} from "react";
import { motion } from "motion/react";
import {
  ArrowDownUp,
  Boxes,
  Braces,
  CheckCheck,
  Cloud,
  Code2,
  Combine,
  Database,
  Gauge,
  GitBranch,
  Globe,
  Layers3,
  Monitor,
  Network,
  PenLine,
  Search,
  Shuffle,
  Sparkles,
  Workflow,
} from "lucide-react";
import {
  SiApacheairflow,
  SiClerk,
  SiDocker,
  SiFastapi,
  SiGo,
  SiJavascript,
  SiLangchain,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiQdrant,
  SiReact,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "@icons-pack/react-simple-icons";

const categories = [
  { id: "all", label: "All", icon: Layers3 },
  { id: "backend", label: "Backend", icon: Code2 },
  { id: "frontend", label: "Frontend", icon: Monitor },
  { id: "ai", label: "AI", icon: Sparkles },
] as const;

type Category = (typeof categories)[number]["id"];

type Skill = {
  name: string;
  category: Exclude<Category, "all">;
  color: string;
  icon: ComponentType<{
    size?: number;
    className?: string;
    style?: CSSProperties;
    "aria-hidden"?: boolean;
  }>;
};

const skills: Skill[] = [
  { name: "Python", category: "backend", color: "#3776AB", icon: SiPython },
  { name: "TypeScript", category: "backend", color: "#3178C6", icon: SiTypescript },
  { name: "JavaScript", category: "backend", color: "#F7DF1E", icon: SiJavascript },
  { name: "Go", category: "backend", color: "#00ADD8", icon: SiGo },
  { name: "Node.js", category: "backend", color: "#5FA04E", icon: SiNodedotjs },
  { name: "FastAPI", category: "backend", color: "#009485", icon: SiFastapi },
  { name: "REST APIs", category: "backend", color: "#628BA8", icon: Braces },
  { name: "Prisma", category: "backend", color: "#5A67D8", icon: SiPrisma },

  { name: "RAG", category: "ai", color: "#B77D91", icon: Sparkles },
  { name: "Hybrid Search", category: "ai", color: "#628BA8", icon: Search },
  { name: "RRF", category: "ai", color: "#829DAB", icon: Combine },
  { name: "Reranking", category: "ai", color: "#C5A6B2", icon: ArrowDownUp },
  { name: "MMR", category: "ai", color: "#8C91A8", icon: Shuffle },
  { name: "Query Rewriting", category: "ai", color: "#B77D91", icon: PenLine },
  { name: "Qdrant", category: "ai", color: "#DC244C", icon: SiQdrant },
  { name: "LangChain", category: "ai", color: "#1C3B49", icon: SiLangchain },
  { name: "LLM Gateways", category: "ai", color: "#628BA8", icon: Network },
  { name: "Retrieval Evaluation", category: "ai", color: "#777783", icon: Gauge },
  { name: "Embeddings", category: "ai", color: "#A9C3D6", icon: Boxes },
  { name: "SQL", category: "backend", color: "#336791", icon: Database },
  { name: "PostgreSQL", category: "backend", color: "#4169E1", icon: SiPostgresql },
  { name: "DynamoDB", category: "backend", color: "#4053D6", icon: Database },
  { name: "Airflow", category: "backend", color: "#017CEE", icon: SiApacheairflow },
  { name: "dbt", category: "backend", color: "#FF694B", icon: Layers3 },
  { name: "Data Modelling", category: "backend", color: "#628BA8", icon: Boxes },

  { name: "React", category: "frontend", color: "#61DAFB", icon: SiReact },
  { name: "Next.js", category: "frontend", color: "#FFFFFF", icon: SiNextdotjs },
  { name: "Tailwind CSS", category: "frontend", color: "#06B6D4", icon: SiTailwindcss },

  { name: "AWS", category: "backend", color: "#FF9900", icon: Cloud },
  { name: "Vercel", category: "backend", color: "#FFFFFF", icon: SiVercel },
  { name: "Docker", category: "backend", color: "#2496ED", icon: SiDocker },
  { name: "CI/CD", category: "backend", color: "#628BA8", icon: GitBranch },
  { name: "Inngest", category: "backend", color: "#B77D91", icon: Workflow },
  { name: "Automated Testing", category: "backend", color: "#5FA04E", icon: CheckCheck },
  { name: "Stripe", category: "backend", color: "#635BFF", icon: SiStripe },
  { name: "Clerk", category: "backend", color: "#6C47FF", icon: SiClerk },
  { name: "SerpAPI", category: "backend", color: "#F7DF1E", icon: Globe },
  { name: "Apify", category: "backend", color: "#C5A6B2", icon: Globe },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredSkills = useMemo(
    () =>
      activeCategory === "all"
        ? skills
        : skills.filter((skill) => skill.category === activeCategory),
    [activeCategory],
  );

  return (
    <section id="skills" className="w-full py-4">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            What I work with
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Skills &amp; Technologies
            <span className="text-muted-foreground">.</span>
          </h2>
        </div>
        <span className="hidden font-mono text-xs text-muted-foreground sm:block">
          {String(skills.length).padStart(2, "0")} SKILLS
        </span>
      </div>

      <div className="mb-7 flex gap-1 overflow-x-auto border-b border-border pb-3">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className="relative flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors"
            >
              {isActive && (
                <motion.span
                  layoutId="skills-active-tab"
                  className="absolute inset-0 rounded-md bg-muted"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 size-3.5" />
              <span
                className={`relative z-10 ${
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
              </span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex flex-wrap gap-2"
      >
        {filteredSkills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.025, duration: 0.25 }}
              whileHover={{ y: -2 }}
              className="group inline-flex cursor-default items-center gap-2 rounded-lg border border-border/70 bg-background/50 px-3 py-2 transition-all duration-300 hover:border-foreground/20 hover:bg-muted/50"
            >
              <Icon
                size={15}
                aria-hidden={true}
                className="shrink-0 text-muted-foreground/70 transition-all duration-300 group-hover:text-[var(--skill-color)] group-hover:drop-shadow-[0_0_6px_var(--skill-color)]"
                style={{ "--skill-color": skill.color } as CSSProperties}
              />
              <span className="whitespace-nowrap text-[13px] font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
        <p className="text-xs text-muted-foreground">Always learning. Always building.</p>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {filteredSkills.length} displayed
        </span>
      </div>
    </section>
  );
}
