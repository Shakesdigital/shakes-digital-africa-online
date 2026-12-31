import React from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getWorkProject, workProjects } from "@/data/workProjects";

const WorkProjectPage: React.FC = () => {
  const { slug = "" } = useParams();
  const project = getWorkProject(slug);
  if (!project) return <main className="container-custom py-20"><h1 className="text-3xl font-bold text-shakes-blue-dark">Project not found</h1><Link to="/our-work" className="mt-6 inline-flex items-center gap-2 text-shakes-teal"><ArrowLeft className="h-4 w-4" /> Back to our work</Link></main>;

  const nextProject = workProjects[(workProjects.findIndex((item) => item.slug === project.slug) + 1) % workProjects.length];
  return (
    <div className="min-h-screen bg-white">
      <Helmet><title>{project.name} | Our Work | Shakes Digital</title><meta name="description" content={project.summary} /></Helmet>
      <Navbar />
      <main>
        <section className="bg-slate-50 py-12 sm:py-16">
          <div className="container-custom">
            <Link to="/our-work" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-shakes-blue-dark hover:text-shakes-teal"><ArrowLeft className="h-4 w-4" /> All projects</Link>
            <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
              <div>
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">{project.sector} · {project.category}</p>
                <h1 className="text-4xl font-bold leading-tight text-shakes-blue-dark sm:text-5xl">{project.name}</h1>
                <p className="mt-5 text-xl leading-relaxed text-slate-600">{project.summary}</p>
                <a href={project.url} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-shakes-blue-dark px-6 py-4 font-semibold text-white transition hover:bg-shakes-teal">Visit the live project <ExternalLink className="h-5 w-5" /></a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10">
                <div className="flex items-center gap-1.5 border-b border-slate-100 px-3 py-2" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-rose-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /><span className="ml-2 h-5 flex-1 rounded bg-slate-50" /></div>
                <img src={project.image} alt={project.alt} className="w-full rounded-b-lg object-cover object-top" />
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 sm:py-20">
          <div className="container-custom grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Project overview</p><h2 className="text-3xl font-bold text-shakes-blue-dark">A public digital experience for its audience</h2><p className="mt-5 leading-relaxed text-slate-600">The notes below describe the public website or application and the information it brings together. They do not make claims about business or community outcomes.</p></div>
            <div className="space-y-8">
              <div className="border-b border-slate-200 pb-7"><h3 className="mb-3 text-xl font-bold text-shakes-blue-dark">Project focus</h3><p className="leading-relaxed text-slate-600">{project.challenge}</p></div>
              <div className="border-b border-slate-200 pb-7"><h3 className="mb-3 text-xl font-bold text-shakes-blue-dark">The public experience</h3><p className="leading-relaxed text-slate-600">{project.solution}</p></div>
              <div><h3 className="mb-4 text-xl font-bold text-shakes-blue-dark">What visitors can explore</h3><ul className="grid gap-3 sm:grid-cols-2">{project.details.map((detail) => <li key={detail} className="rounded-xl bg-slate-50 px-4 py-4 font-medium text-slate-700">{detail}</li>)}</ul></div>
            </div>
          </div>
        </section>
        <section className="bg-shakes-blue-dark py-14 text-white"><div className="container-custom flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-200">Ready to begin?</p><h2 className="mt-2 text-3xl font-bold">Let’s shape your next useful digital solution.</h2></div><Link to="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-shakes-orange px-6 py-4 font-bold text-white hover:bg-orange-600">Start a project <ArrowRight className="h-5 w-5" /></Link></div></section>
        <section className="py-12"><div className="container-custom flex flex-wrap items-center justify-between gap-4"><p className="font-semibold text-slate-500">Next project: {nextProject.name}</p><Link to={`/our-work/${nextProject.slug}`} className="inline-flex items-center gap-2 font-bold text-shakes-blue-dark hover:text-shakes-teal">Explore next <ArrowRight className="h-4 w-4" /></Link></div></section>
      </main>
      <Footer />
    </div>
  );
};

export default WorkProjectPage;
