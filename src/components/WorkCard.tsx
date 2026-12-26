import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import type { WorkProject } from "@/data/workProjects";

const WorkCard: React.FC<{ project: WorkProject; compact?: boolean }> = ({ project, compact = false }) => (
  <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <Link to={`/our-work/${project.slug}`} className="block overflow-hidden bg-slate-100" aria-label={`Read more about ${project.name}`}>
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className={`w-full object-cover object-top transition duration-500 group-hover:scale-[1.025] ${compact ? "h-52" : "h-56 sm:h-64"}`}
      />
    </Link>
    <div className="p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-shakes-teal">
        <span>{project.sector}</span><span aria-hidden="true">/</span><span className="text-slate-500">{project.category}</span>
      </div>
      <h3 className="mb-3 text-xl font-bold text-shakes-blue-dark sm:text-2xl">
        <Link to={`/our-work/${project.slug}`} className="hover:text-shakes-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-shakes-teal">{project.name}</Link>
      </h3>
      <p className="mb-6 leading-relaxed text-slate-600">{project.summary}</p>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <Link to={`/our-work/${project.slug}`} className="inline-flex items-center gap-2 font-semibold text-shakes-blue-dark hover:text-shakes-teal">
          Read the story <ArrowUpRight className="h-4 w-4" />
        </Link>
        <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-shakes-orange">
          Visit website <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  </article>
);

export default WorkCard;
