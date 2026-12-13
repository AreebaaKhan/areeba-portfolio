"use client";

import { useState } from "react";
import { projects, categories } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import PageIndex from "@/components/ui/PageIndex";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function ProjectFilter() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(active));

  return (
    <div className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-8">
      <PageIndex label="Projects" items={visible} />
      <div className="min-w-0">
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                active === cat
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line text-muted hover:text-fg"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <div
              key={project.slug}
              id={project.slug}
              tabIndex={-1}
              className="min-w-0 scroll-mt-36 rounded-2xl target:focus:ring-2 target:focus:ring-accent target:focus:ring-offset-4 target:focus:ring-offset-bg lg:scroll-mt-24"
            >
              <Reveal className="h-full" delay={Math.min(i, 3) * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}