import Image from "next/image";
import type { CSSProperties } from "react";
import HeroUnderline from "@/components/hero-underline";
import SkillsSection from "@/components/skills-section";
import { ContributionGraph } from "@/components/contribution-graph";
import { ProjectCard } from "@/components/project-card";
import { getContributions } from "@/lib/contributions";

const fade = (delay: string) => ({ "--fade-delay": delay }) as CSSProperties;

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8 flex items-end justify-between">
      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {title}
          <span className="text-muted-foreground">.</span>
        </h2>
      </div>
    </div>
  );
}

const experience = [
  "Fixed IDOR vulnerabilities by enforcing authenticated identity from verified Cognito JWTs across protected routes",
  "Prevented concurrent credit-billing bypasses with atomic fail-closed quota enforcement",
  "Built a three-tier trend-data pipeline with fallbacks, circuit breaking, and DynamoDB caching",
  "Implemented Stripe checkout, webhooks, subscription transitions, and an audit ledger",
  "Improved delivery workflows with CI/CD checks for linting, type-checking, tests, and secret scanning",
];

const contributions = [
  {
    name: "NanoCollective / nanotune",
    href: "https://github.com/Nano-Collective/nanotune/pulls?q=is%3Apr+state%3Aclosed+author%3Atusharui",
    items: [
      "Built and integrated core tuning and evaluation utilities to improve reproducibility of LLM experimentation workflows",
      "Improved developer experience with cleaner APIs, better error handling, and test coverage for critical paths",
      "Refactored internal modules for modularity, making them easier to extend and compose",
    ],
  },
  {
    name: "Ciaren Labs / Ciaren",
    href: "https://github.com/ciaren-labs/Ciaren/pulls?q=is%3Apr+state%3Aclosed+author%3Atusharui",
    items: [
      "Implemented and extended backend functionality to support AI and agent workflows with cleaner typed interfaces",
      "Hardened validation and error flows to make services more predictable and production-friendly",
      "Contributed to developer tooling and integration points to streamline local dev workflows",
    ],
  },
];

export default async function Home() {
  const contributionData = await getContributions();

  return (
    <main className="relative flex min-h-dvh flex-col gap-16">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="order-2 flex flex-col gap-4 md:order-1">
              <div className="relative w-fit">
                <h1 className="hero-title text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                  Hi, I&apos;m Tushar.
                </h1>
                <HeroUnderline />
              </div>
              <p
                className="fade-up max-w-[600px] text-base text-muted-foreground md:text-lg lg:text-xl"
                style={fade("0.08s")}
              >
                Applied AI Engineer building RAG pipelines, intelligent AI agents,
                AI products, and high-performance backend systems.
              </p>
              <div
                className="fade-up flex flex-wrap items-center gap-3 text-sm text-muted-foreground"
                style={fade("0.14s")}
              >
                <a
                  href="https://github.com/tusharui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  GitHub
                </a>
                <span>·</span>
                <a
                  href="https://www.linkedin.com/in/tushar-chauhan-3796902a6/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  LinkedIn
                </a>
                <span>·</span>
                <a
                  href="https://x.com/tusharuii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  X / Twitter
                </a>
                <span>·</span>
                <a
                  href="mailto:workwithtushar81@gmail.com"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Email
                </a>
                <span>·</span>
                <a
                  href="https://cal.com/tushar-chauhan-flqzfv/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Book a call
                </a>
              </div>
            </div>
            <div className="fade-up order-1 flex flex-col items-center gap-3 md:order-2" style={fade("0.04s")}>
              <Image
                src="/avatar.png"
                alt="Tushar Chauhan"
                width={128}
                height={128}
                priority
                sizes="(max-width: 768px) 200px, 128px"
                className="size-24 rounded-full border object-cover shadow-lg ring-4 ring-muted md:size-32"
              />
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                Open to Work
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="flex flex-col gap-y-4">
        <div className="fade-up" style={fade("0.12s")}>
          <h2 className="text-xl font-bold">About</h2>
        </div>
        <div className="fade-up flex flex-col gap-4 text-sm leading-7 text-muted-foreground sm:text-base" style={fade("0.16s")}>
          <p>
            Applied AI Engineer focused on building production-ready RAG
            pipelines, LLM-powered applications, intelligent model routing, and
            reliable backend systems. Experienced with Python, TypeScript, API
            development, AI evaluation, and backend reliability.
          </p>
          <p>
            Open-source contributor to{" "}
            <a
              href="https://github.com/Nano-Collective"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              NanoCollective
            </a>
            ,{" "}
            <a
              href="https://github.com/ciaren-labs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Ciaren Labs
            </a>
            , and{" "}
            <a
              href="https://github.com/rodrigo-arenas/Sklearn-genetic-opt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              sklearn-genetic-opt
            </a>
            , contributing to AI/ML libraries and developer tooling.
          </p>
        </div>
      </section>

      <section id="experience" className="flex flex-col gap-y-6">
        <div className="fade-up" style={fade("0.2s")}>
          <SectionTitle eyebrow="Where I've worked" title="Experience" />
        </div>
        <div className="fade-up flex flex-col gap-4" style={fade("0.24s")}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-base font-medium text-foreground sm:text-lg">
              <a
                href="https://www.linkedin.com/company/avoir-ai/home/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Avoir
              </a>
            </h3>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Aug 2026 · Remote
            </p>
          </div>
          <ul className="flex flex-col gap-2 pl-4 font-mono text-sm leading-6 text-foreground/90">
            {experience.map((item) => (
              <li key={item} className="list-disc">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="open-source" className="flex flex-col gap-y-6">
        <div className="fade-up" style={fade("0.28s")}>
          <SectionTitle eyebrow="Community" title="Open Source" />
        </div>
        <div className="fade-up flex flex-col gap-6" style={fade("0.32s")}>
          {contributions.map((project) => (
            <div key={project.name} className="flex flex-col gap-3">
              <h3 className="text-base font-medium text-foreground sm:text-lg">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  {project.name}
                </a>
              </h3>
              <ul className="flex flex-col gap-2 pl-4 font-mono text-sm leading-6 text-foreground/90">
                {project.items.map((item) => (
                  <li key={item} className="list-disc">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills">
        <SkillsSection />
      </section>

      <section id="contribution-graph">
        <div className="fade-up" style={fade("0.36s")}>
          <ContributionGraph data={contributionData} />
        </div>
      </section>

      <section id="projects">
        <div className="flex min-h-0 flex-col gap-y-8">
          <div className="flex flex-col items-center justify-center gap-y-4">
            <div className="flex w-full items-center">
              <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
              <div className="z-10 rounded-xl border bg-primary px-4 py-1">
                <span className="text-sm font-medium text-primary-foreground">
                  My Projects
                </span>
              </div>
              <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
            </div>
            <div className="flex flex-col items-center justify-center gap-y-3">
              <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">
                Check out my latest work
              </h2>
              <p className="max-w-xl text-balance text-center text-muted-foreground md:text-lg/relaxed">
                Production products I designed, built, and shipped.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-[800px] grid-cols-1 gap-3 auto-rows-fr sm:grid-cols-2">
            <ProjectCard
              title="Nexo"
              description="Private document grounded Q&A with hybrid retrieval and cited answers"
              live="https://nexo-tau-three.vercel.app"
              github="https://github.com/tusharui/nexo"
              image="/projects/nexo.png"
              dates="2026"
              tags={["Next.js", "RAG", "Qdrant", "Clerk", "Gemini"]}
            />
            <ProjectCard
              title="Invoicer"
              description="Production invoicing SaaS with payment tracking PNG downloads and PDF email delivery"
              live="https://invoicer-ashy-gamma.vercel.app"
              github="https://github.com/tusharui/invoicer"
              image="/projects/invoicer.png"
              dates="2026"
              stats="432 visitors · 742 page views"
              tags={["Next.js", "Prisma", "Neon", "Clerk", "Stripe"]}
            />
            <ProjectCard
              title="Automated Pipeline"
              description="End-to-end weather data pipeline orchestrated with Airflow, idempotent PostgreSQL ingestion, dbt transformations, and Superset dashboards"
              github="https://github.com/tusharui/automated_pipeline"
              image="/projects/automated-pipeline.png"
              dates="2026"
              tags={["Python", "Airflow", "dbt", "PostgreSQL", "Docker", "Superset"]}
            />
          </div>
        </div>
      </section>

      <section id="contact" className="flex flex-col gap-y-5 border-t border-border pt-10">
        <div className="flex flex-col gap-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Lets work together
          </h2>
        </div>
        <div className="flex max-w-xl flex-col gap-3 text-sm leading-7 text-muted-foreground sm:text-base">
          <p>
            If you like my work and think I could help build your product lets talk
          </p>
          <p>
            Book a quick call with me to discuss your requirements your ideas and what
            youre looking to build We can figure out the next steps together
          </p>
          <p className="font-medium text-foreground">Lets build something meaningful</p>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href="https://cal.com/tushar-chauhan-flqzfv/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
          >
            Book a call with Tushar
          </a>
          <p className="text-sm text-muted-foreground">
            Or reach me directly at{" "}
            <a
              href="mailto:workwithtushar81@gmail.com"
              className="font-medium text-foreground underline underline-offset-4"
            >
              workwithtushar81@gmail.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
