"use client";

import { BriefcaseBusiness, CalendarDays, FolderGit2, Mail, Phone, User } from "lucide-react";
import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { Dock, DockIcon } from "@/components/ui/dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { LinkedInIcon } from "@/components/linkedin-icon";

const navItems = [
  { href: "#about", label: "About", icon: User },
  { href: "#experience", label: "Experience", icon: BriefcaseBusiness },
  { href: "#skills", label: "Skills", icon: FolderGit2 },
  { href: "#contribution-graph", label: "Contributions", icon: CalendarDays },
  { href: "#projects", label: "Projects", icon: FolderGit2 },
] as const;

const iconClass =
  "flex size-10 items-center justify-center rounded-xl border border-transparent bg-transparent text-muted-foreground transition-all duration-200 hover:border-border hover:bg-muted hover:text-foreground";

export function Navbar() {
  return (
    <nav
      aria-label="Primary"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3"
    >
      <Dock
        iconSize={32}
        iconMagnification={48}
        className="pointer-events-auto flex h-14 w-fit max-w-full items-center gap-1.5 rounded-2xl border border-border/70 bg-background/80 px-2 shadow-lg shadow-black/5 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/65"
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} aria-label={item.label} title={item.label}>
            <DockIcon className={iconClass}>
              <item.icon className="size-[18px]" />
            </DockIcon>
          </a>
        ))}

        <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />

        <a
          href="https://github.com/tusharui"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <DockIcon className={iconClass}>
            <SiGithub aria-hidden="true" className="size-[18px]" />
          </DockIcon>
        </a>
        <a
          href="https://www.linkedin.com/in/tushar-chauhan-3796902a6/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <DockIcon className={iconClass}>
            <LinkedInIcon className="size-[18px]" />
          </DockIcon>
        </a>
        <a
          href="https://x.com/tusharuii"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (Twitter)"
          title="X (Twitter)"
        >
          <DockIcon className={iconClass}>
            <SiX aria-hidden="true" className="size-[16px]" />
          </DockIcon>
        </a>
        <a
          href="mailto:workwithtushar81@gmail.com"
          aria-label="Email"
          title="Email"
        >
          <DockIcon className={iconClass}>
            <Mail className="size-[18px]" />
          </DockIcon>
        </a>
        <a
          href="https://cal.com/tushar-chauhan-flqzfv/30min"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a call"
          title="Book a call"
        >
          <DockIcon className={iconClass}>
            <Phone className="size-[18px]" />
          </DockIcon>
        </a>

        <span className="mx-1 h-6 w-px bg-border" aria-hidden="true" />

        <DockIcon className={iconClass}>
          <ThemeToggle />
        </DockIcon>
      </Dock>
    </nav>
  );
}
