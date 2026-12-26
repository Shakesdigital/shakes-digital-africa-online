import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";
import { workProjects } from "@/data/workProjects";

const OurWork: React.FC = () => {
  const sectors = [...new Set(workProjects.map((project) => project.sector))];

  return (
    <div className="min-h-screen bg-white">
      <Helmet><title>Our Work | Shakes Digital</title><meta name="description" content="Explore websites and digital application solutions built by Shakes Digital for tourism, community development, and growing businesses across Uganda." /></Helmet>
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-shakes-blue-dark py-20 text-white sm:py-28">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(31,173,157,0.28),transparent_40%),linear-gradient(130deg,rgba(9,26,46,0.98),rgba(13,52,71,0.96))]" />
          <div className="container-custom">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-teal-200">Selected work · Uganda and beyond</p>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] sm:text-6xl">Digital experiences with a job to do.</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">We build websites and digital applications around real needs: helping travelers plan, communities connect, and businesses move their work forward.</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-200">The thread through every project</p>
                <p className="mt-3 text-lg leading-relaxed text-white">Start with people and context. Choose the right digital tool. Make the next useful step easy to take.</p>
                <a href="#projects" className="mt-5 inline-flex items-center gap-2 font-semibold text-white hover:text-teal-200">Browse projects <ArrowRight className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 sm:py-20">
          <div className="container-custom">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Work by sector</p>
                <h2 className="text-3xl font-bold text-shakes-blue-dark sm:text-4xl">A closer look at what we have built</h2>
                <p className="mt-4 text-lg text-slate-600">Every project below is live. Open its story to see the thinking behind it, or visit the independent website directly.</p>
              </div>
              <span className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">{workProjects.length} live projects</span>
            </div>
            <div className="space-y-16">
              {sectors.map((sector) => {
                const projects = workProjects.filter((project) => project.sector === sector);
                return <section key={sector} aria-labelledby={`sector-${sector.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}>
                  <div className="mb-6 flex items-center gap-4"><h3 id={`sector-${sector.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`} className="text-2xl font-bold text-shakes-blue-dark">{sector}</h3><div className="h-px flex-1 bg-slate-200" /></div>
                  <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => <WorkCard key={project.slug} project={project} />)}</div>
                </section>;
              })}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="container-custom">
            <div className="relative overflow-hidden rounded-3xl bg-shakes-blue-dark px-7 py-12 text-white sm:px-12 sm:py-16">
              <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" aria-hidden="true" />
              <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-teal-300/20" aria-hidden="true" />
              <div className="relative max-w-3xl">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-teal-200">Your idea belongs here</p>
                <h2 className="text-3xl font-bold leading-tight sm:text-5xl">Have a challenge worth solving?</h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">Bring us the problem, the people it affects, and where you want to go. We will help shape a digital application solution that makes the next step feel possible.</p>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-shakes-orange px-6 py-4 font-bold text-white shadow-lg transition hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Start a project <ArrowUpRight className="h-5 w-5" /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OurWork;
