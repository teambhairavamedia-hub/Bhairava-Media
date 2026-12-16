"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buyerTypeLabels,
  buyerTypeOrder,
  serviceLabels,
  workPortfolio,
  type BuyerTypeKey,
  type WorkPortfolioItem,
} from "@/lib/experience";

/* Case Studies: flagship projects first, then the whole portfolio filterable by buyer type (layout from the Little
   Giant Labs work page, in Bhairava colours) */
const copy = {
  featuredEyebrow: "Featured Work",
  featuredTitle: ["Enterprise & technology", "flagship engagements"],
  browseEyebrow: "Browse by buyer type",
  allCategories: "All",
  filterLabel: "Filter projects by buyer type",
  searchLabel: "Search projects",
  searchPlaceholder: "Search projects",
  viewLabel: "Project view",
  approachLabel: "Approach",
  relevantServicesLabel: "Relevant services",
  discussSimilar: "Discuss a similar project",
  exploreProject: "View project",
  readDetails: "Read project details",
  noResults: "No projects found",
  clearFilters: "Clear filters",
  closeDetails: "Close project details",
};

const syne: CSSProperties = { fontFamily: "var(--font-syne), sans-serif" };
const border = "border-[#0a0a0a]/10";
const muted = "text-[#0a0a0a]/60";

/* Blurred copy of the image behind a contained copy, so every aspect ratio fills its frame */
function ProjectMedia({ project, src, className = "" }: { project: WorkPortfolioItem; src?: string; className?: string }) {
  const image = src ?? project.image;
  return (
    <div className={`relative w-full overflow-hidden bg-[#f4f4f3] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- remote Blob media, no image loader configured */}
      <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-xl" />
      {/* eslint-disable-next-line @next/next/no-img-element -- remote Blob media, no image loader configured */}
      <img
        src={image}
        alt={`${project.client} — ${project.displayTag}`}
        loading="lazy"
        decoding="async"
        className="relative z-10 h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {project.mediaType === "video" && (
        <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
          <span aria-hidden="true">▶</span> Film
        </span>
      )}
    </div>
  );
}

function Tags({ project, size = "sm" }: { project: WorkPortfolioItem; size?: "sm" | "xs" }) {
  const text = size === "sm" ? "text-[10px]" : "text-[9px]";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`rounded-full border border-[#800000]/35 px-3 py-1 ${text} font-semibold uppercase tracking-[0.14em] text-[#800000]`}>
        {buyerTypeLabels[project.buyerType]}
      </span>
      {project.displayTag && (
        <span className={`rounded-full border px-3 py-1 ${text} font-medium uppercase tracking-[0.12em] ${border} ${muted}`}>
          {project.displayTag}
        </span>
      )}
    </div>
  );
}

function ServiceChips({ project }: { project: WorkPortfolioItem }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.services.map((service) => (
        <span key={service} className={`rounded-full border px-3 py-1 text-[11px] font-medium ${border} ${muted}`}>
          {serviceLabels[service]}
        </span>
      ))}
    </div>
  );
}

export function CaseStudyGrid() {
  const [activeFilter, setActiveFilter] = useState<BuyerTypeKey | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<WorkPortfolioItem | null>(null);

  const featuredProjects = useMemo(() => workPortfolio.filter((project) => project.featured), []);

  const filters = useMemo(
    () => [
      { key: null as BuyerTypeKey | null, label: copy.allCategories },
      ...buyerTypeOrder.map((key) => ({ key, label: buyerTypeLabels[key] })),
    ],
    [],
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return workPortfolio.filter(
      (project) =>
        (activeFilter === null || project.buyerType === activeFilter) &&
        (!query ||
          project.client.toLowerCase().includes(query) ||
          buyerTypeLabels[project.buyerType].toLowerCase().includes(query) ||
          project.displayTag.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query)),
    );
  }, [activeFilter, searchQuery]);

  /* Escape closes the dialog */
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject]);

  return (
    <div className="space-y-16 text-[#0a0a0a]">
      {/* ── Flagship showcase ── */}
      <section aria-labelledby="featured-work-heading" className="space-y-8">
        <div>
          <p className="bm-eyebrow" style={{ marginBottom: "0.75rem" }}>{copy.featuredEyebrow}</p>
          <h2
            id="featured-work-heading"
            className="text-balance text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.035em]"
            style={syne}
          >
            {copy.featuredTitle[0]}
            <span className="block text-[#800000]">{copy.featuredTitle[1]}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:border-[#800000]/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] ${border}`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`${copy.exploreProject}: ${project.client}`}
                className="block cursor-pointer border-b border-[#800000]/15 text-left"
              >
                <ProjectMedia project={project} className="aspect-[16/9]" />
              </button>

              <div className="flex flex-1 flex-col p-6 md:p-8">
                <Tags project={project} />
                <h3 className="mt-4 text-2xl font-bold leading-[1.12] tracking-[-0.03em] md:text-[1.75rem]" style={syne}>
                  {project.client}
                </h3>
                <p className={`mt-4 text-sm leading-[1.7] md:text-[0.95rem] ${muted}`}>{project.description}</p>
                {project.approach && (
                  <p className="mt-3 text-sm leading-[1.7] text-[#0a0a0a]/75">
                    <strong className="font-semibold text-[#0a0a0a]">{copy.approachLabel}: </strong>
                    {project.approach}
                  </p>
                )}
                <div className="mt-6">
                  <ServiceChips project={project} />
                </div>
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#800000] hover:underline"
                  >
                    {copy.exploreProject} <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Whole portfolio, filterable by buyer type ── */}
      <section aria-labelledby="browse-buyer-type-heading" className="space-y-8">
        <p id="browse-buyer-type-heading" className="bm-eyebrow">{copy.browseEyebrow}</p>

        <div className={`flex flex-col gap-5 border-b pb-6 lg:flex-row lg:items-center lg:justify-between ${border}`}>
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.filterLabel}>
            {filters.map((filter) => {
              const active = filter.key === activeFilter;
              return (
                <button
                  key={filter.key ?? "all"}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.key);
                    setExpandedIndex(null);
                  }}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "border-[#800000] bg-[#800000] text-white"
                      : `${border} ${muted} hover:border-[#800000]/50 hover:text-[#0a0a0a]`
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="work-search">{copy.searchLabel}</label>
            <input
              id="work-search"
              type="search"
              placeholder={copy.searchPlaceholder}
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setExpandedIndex(null);
              }}
              className={`w-full rounded-full border bg-white px-4 py-2 text-sm outline-none placeholder:text-[#0a0a0a]/35 focus:border-[#800000]/60 sm:w-52 ${border}`}
            />
            <div className={`flex self-start rounded-full border p-1 sm:self-auto ${border}`} role="group" aria-label={copy.viewLabel}>
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={viewMode === mode}
                  onClick={() => {
                    setViewMode(mode);
                    setExpandedIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    viewMode === mode ? "bg-[#0a0a0a] text-white" : `${muted} hover:text-[#0a0a0a]`
                  }`}
                >
                  {mode === "grid" ? "Grid" : "List"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.button
                  key={project.slug}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  onClick={() => setSelectedProject(project)}
                  className={`group flex h-full cursor-pointer flex-col rounded-2xl border bg-white p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#800000]/50 hover:shadow-xl sm:p-5 ${border}`}
                >
                  <ProjectMedia project={project} className={`mb-5 aspect-[16/10] rounded-xl border ${border}`} />
                  <div className="flex flex-1 flex-col px-1 pb-1">
                    <div className="mb-3">
                      <Tags project={project} size="xs" />
                    </div>
                    <h3
                      className="text-[1.3rem] font-bold leading-[1.12] tracking-[-0.03em] transition-colors group-hover:text-[#800000] md:text-2xl"
                      style={syne}
                    >
                      {project.client}
                    </h3>
                    <p className={`mt-3 text-sm leading-[1.65] ${muted}`}>{project.description}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#800000]">
                      {copy.exploreProject} <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className={`divide-y divide-[#0a0a0a]/10 border-y ${border}`}>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const expanded = expandedIndex === index;
                return (
                  <motion.div key={project.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedIndex(expanded ? null : index)}
                      className="group flex w-full cursor-pointer flex-col gap-3 py-6 text-left sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span className="text-xs tabular-nums text-[#800000]">{String(index + 1).padStart(2, "0")}</span>
                        <span
                          className="text-2xl font-bold tracking-tight transition-colors group-hover:text-[#800000] md:text-3xl"
                          style={syne}
                        >
                          {project.client}
                        </span>
                        {project.displayTag && (
                          <span className={`rounded-full border px-3 py-1 text-[9px] font-medium uppercase tracking-wider ${border} ${muted}`}>
                            {project.displayTag}
                          </span>
                        )}
                      </span>
                      <span className="flex items-center justify-between gap-6 pl-9 sm:justify-end sm:pl-0">
                        <span className={`text-[10px] font-semibold uppercase tracking-widest ${muted}`}>
                          {buyerTypeLabels[project.buyerType]}
                        </span>
                        <span className="text-xl text-[#800000]" aria-hidden="true">
                          {expanded ? "−" : "+"}
                        </span>
                      </span>
                    </button>
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className={`mb-6 rounded-xl border bg-white p-5 md:ml-12 md:p-6 ${border}`}>
                            <p className={`max-w-3xl text-sm leading-relaxed md:text-base ${muted}`}>{project.description}</p>
                            {project.approach && (
                              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#0a0a0a]/75">
                                <strong className="font-semibold text-[#0a0a0a]">{copy.approachLabel}: </strong>
                                {project.approach}
                              </p>
                            )}
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="mt-5 cursor-pointer text-xs font-semibold uppercase tracking-widest text-[#800000] hover:underline"
                            >
                              {copy.readDetails} ↗
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className={`rounded-2xl border border-dashed p-12 text-center ${border}`}>
            <p className="text-xl font-bold" style={syne}>{copy.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter(null);
              }}
              className="mt-3 cursor-pointer text-sm text-[#800000] hover:underline"
            >
              {copy.clearFilters}
            </button>
          </div>
        )}
      </section>

      {/* ── Project detail dialog ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              className={`relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border bg-white p-6 text-[#0a0a0a] shadow-2xl md:p-9 ${border}`}
            >
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProject(null)}
                aria-label={copy.closeDetails}
                className={`absolute right-5 top-5 z-30 cursor-pointer rounded-full border bg-white/90 px-3 py-1 text-lg ${border} ${muted} hover:text-[#0a0a0a]`}
              >
                ×
              </button>

              {selectedProject.video ? (
                <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-[#0a0a0a]/10 bg-black">
                  <video
                    src={selectedProject.video}
                    poster={selectedProject.image}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <ProjectMedia
                  project={selectedProject}
                  src={selectedProject.detailImage}
                  className={`mb-6 aspect-[16/10] rounded-2xl border ${border}`}
                />
              )}

              <div className="pr-10">
                <Tags project={selectedProject} />
              </div>

              <h2 id="project-dialog-title" className="mt-4 max-w-xl text-3xl font-bold leading-tight md:text-4xl" style={syne}>
                {selectedProject.client}
              </h2>

              <p className={`mt-5 max-w-xl text-base leading-relaxed ${muted}`}>{selectedProject.description}</p>

              {selectedProject.approach && (
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#0a0a0a]/75 md:text-base">
                  <strong className="font-semibold text-[#0a0a0a]">{copy.approachLabel}: </strong>
                  {selectedProject.approach}
                </p>
              )}

              {selectedProject.services.length > 0 && (
                <div className="mt-6">
                  <p className={`mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] ${muted}`}>
                    {copy.relevantServicesLabel}
                  </p>
                  <ServiceChips project={selectedProject} />
                </div>
              )}

              <div className={`mt-8 border-t pt-6 ${border}`}>
                <Link href="/contact" onClick={() => setSelectedProject(null)} className="bm-cta">
                  {copy.discussSimilar} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
