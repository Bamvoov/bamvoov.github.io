"use client";

import { Project } from "../types";
import { PixelCursor, PixelDialogArrow } from "./PixelSprites";

type ProjectsProps = {
  projects?: Project[];
};

export default function Projects({ projects = [] }: ProjectsProps) {
  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects" className="mt-12 w-full">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-pixel text-sm uppercase tracking-wider text-text-color whitespace-nowrap">
          02. Projects
        </h2>
        <span className="h-0.5 flex-1 bg-border-strong" />
        <span className="font-pixel text-[10px] text-muted uppercase tracking-wider whitespace-nowrap">
          built &amp; shipped
        </span>
      </div>

      <div className="space-y-4">
        {projects.map((project, index) => {
          const num = String(index + 1).padStart(2, "0");
          const repoUrl = project.repo?.trim();
          const demoUrl = project.demo?.trim();

          return (
            <article
              key={project.id}
              className="group gb-panel p-5 hover:bg-bg-2"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-pixel text-xs text-muted group-hover:text-accent">
                    {num}
                  </span>
                  <PixelCursor className="w-2 h-2.5 text-accent hidden group-hover:inline-block" />
                  <h3 className="font-pixel text-base sm:text-lg text-text-color">
                    {project.title.trim()}
                  </h3>
                </div>
              </div>

              <p className="mt-2.5 font-mono text-sm text-muted leading-relaxed">
                {project.description.trim()}
              </p>

              {(repoUrl || (demoUrl && demoUrl !== "#")) && (
                <div className="mt-4 flex flex-wrap items-center gap-3 font-pixel text-[11px] uppercase">
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-border-strong bg-bg-2 text-text-color hover:bg-accent hover:text-accent-fg hover:border-accent"
                    >
                      <span>source</span>
                      <span className="text-[10px] opacity-75">
                        ({repoUrl.replace(/^https?:\/\//, "")})
                      </span>
                    </a>
                  )}
                  {demoUrl && demoUrl !== "#" && (
                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-border-strong bg-bg-1 text-text-color hover:bg-accent hover:text-accent-fg hover:border-accent"
                    >
                      <span>demo</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t-2 border-bg-3 flex items-center justify-between font-mono text-xs text-muted">
        <span>more to come soon (hopefully)</span>
        <PixelDialogArrow className="w-3 h-2 text-accent" />
      </div>
    </section>
  );
}
