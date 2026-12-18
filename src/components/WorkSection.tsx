"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";

export default function WorkSection() {
  const [detailsOpenId, setDetailsOpenId] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="bg-[var(--bg)] py-20 sm:py-28 px-4 sm:px-8 border-b border-neutral-300/60"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              {"03 // Work"}
            </div>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
              Featured{" "}
              <span className="font-serif italic font-normal">project.</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-neutral-500">
            Production Android &amp; Full-Stack engineering
          </p>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((project) => {
            const isDetailsOpen = detailsOpenId === project.id;

            return (
              <article
                key={project.id}
                className="relative rounded-2xl border border-[#0a0a0a] bg-white p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_24px_60px_rgba(0,0,0,0.09)]"
              >
                {/* Top metadata bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
                      {`${project.index} // Featured Project`}
                    </span>
                    {project.release && (
                      <span className="rounded-full bg-[#0a0a0a] text-white px-2.5 py-0.5 font-mono text-[11px] tracking-wider">
                        Release {project.release}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-neutral-500">
                    {project.kicker}
                  </span>
                </div>

                {/* Main content */}
                <div className="my-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0a0a0a]">
                        {project.title} —{" "}
                        <span className="font-serif italic font-normal text-neutral-700">
                          {project.subtitle}
                        </span>
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-neutral-600 max-w-2xl">
                      {project.description}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-200 bg-[#fafafa] px-3 py-1 font-mono text-[11px] text-[#0a0a0a]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key features */}
                  <div className="lg:col-span-5 rounded-xl border border-neutral-200 bg-[#fafafa] p-5">
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-3">
                      Key Capabilities
                    </div>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0a0a0a] shrink-0"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Expandable Project Details */}
                {isDetailsOpen && project.highlights && (
                  <div
                    id={`project-details-${project.id}`}
                    className="mb-6 rounded-xl border border-neutral-200 bg-[#f4f2ee]/60 p-5 space-y-3"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                      Engineering &amp; Release Details
                    </div>
                    <ul className="space-y-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0a0a0a] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-5 border-t border-neutral-200 flex flex-wrap items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0a0a] text-white px-5 py-2.5 text-xs sm:text-sm font-medium hover:bg-neutral-800 transition-colors"
                  >
                    <span>View on GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  {project.apkUrl && (
                    <a
                      href={project.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white text-[#0a0a0a] px-5 py-2.5 text-xs sm:text-sm font-mono hover:border-[#0a0a0a] transition-colors"
                    >
                      <span>Download APK</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setDetailsOpenId((curr) =>
                        curr === project.id ? null : project.id
                      )
                    }
                    aria-expanded={isDetailsOpen}
                    aria-controls={`project-details-${project.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-[#fafafa] text-[#0a0a0a] px-5 py-2.5 text-xs sm:text-sm font-medium hover:border-[#0a0a0a] hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>
                      {isDetailsOpen
                        ? "Hide Project Details"
                        : "View Project Details"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
