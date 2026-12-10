"use client";

import Image from "next/image";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Globe } from "lucide-react";

type ProjectCardProps = {
  title: string;
  live?: string;
  github: string;
  description: string;
  dates?: string;
  status?: string;
  tags: readonly string[];
  image?: string;
  stats?: string;
};

export function ProjectCard({
  title,
  live,
  github,
  description,
  dates,
  status = "Active",
  tags,
  image,
  stats,
}: ProjectCardProps) {
  const statusDot =
    status.toLowerCase() === "paused" ? "bg-amber-500" : "bg-emerald-500";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-border bg-card text-foreground transition-colors duration-300">
      <div className="relative h-[180px] shrink-0 overflow-hidden bg-muted/30">
        <div className="absolute bottom-0 left-1/2 h-[132px] w-[80%] -translate-x-1/2 translate-y-[12px] overflow-hidden rounded-t-xl border-2 border-foreground/90 bg-background shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:w-[82%]">
          <div className="flex h-full flex-col">
            <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-border px-3">
              <span className="size-2 rounded-full bg-[#e85e4d]" />
              <span className="size-2 rounded-full bg-[#f7d88a]" />
              <span className="size-2 rounded-full bg-[#248e8b]" />
              <span className="ml-2 truncate font-mono text-[10px] text-muted-foreground">
                {title.toLowerCase()}.app
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center bg-background">
              {image ? (
                <Image
                  src={image}
                  alt={`${title} preview`}
                  fill
                  sizes="(max-width: 640px) 80vw, 320px"
                  className="object-cover object-top"
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-5 flex items-center justify-between gap-3">
          {dates ? (
            <span className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
              {dates}
            </span>
          ) : (
            <span />
          )}
          <span className="ml-auto flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <span className={`size-2.5 rounded-full ${statusDot}`} />
            {status}
          </span>
        </div>

        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="min-w-0 truncate text-xl font-bold tracking-tight text-primary transition-colors duration-300">
            {title}
          </h3>
          <div className="flex shrink-0 items-center gap-3 text-muted-foreground">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} on GitHub`}
              title="GitHub"
              className="transition-all duration-200 hover:-translate-y-0.5 hover:text-foreground"
            >
              <SiGithub aria-hidden="true" className="size-[16px]" />
            </a>
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo of ${title}`}
                title="Live demo"
                className="transition-all duration-200 hover:-translate-y-0.5 hover:text-foreground"
              >
                <Globe className="size-[18px]" />
              </a>
            )}
          </div>
        </div>

        <p className="flex-1 font-mono text-sm leading-[1.5] text-foreground/90">
          {description}
        </p>

        {stats && (
          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {stats}
          </p>
        )}

        {tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-transparent px-2 py-1 font-mono text-[11px] font-normal text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
