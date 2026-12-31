import React from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkCard from "@/components/WorkCard";
import { workProjects } from "@/data/workProjects";
import LandingCTA from "@/components/LandingCTA";

const OurWork: React.FC = () => {
  const sectors = [...new Set(workProjects.map((project) => project.sector))];

  return (
    <div className="min-h-screen bg-white">
      <Helmet><title>Our Work | Shakes Digital</title><meta name="description" content="Explore selected websites and digital applications by Shakes Digital across tourism, community development, and business." /></Helmet>
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-shakes-blue-dark py-20 text-white sm:py-28">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(31,173,157,0.28),transparent_40%),linear-gradient(130deg,rgba(9,26,46,0.98),rgba(13,52,71,0.96))]" />
          <div className="container-custom">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-teal-200">Selected work · Uganda and beyond</p>
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] sm:text-6xl">Digital experiences with a job to do.</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl">Explore websites and digital applications for travel, community development, and business. Each project has its own audience, purpose, and public experience.</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-200">Explore the work</p>
                <p className="mt-3 text-lg leading-relaxed text-white">Read a short overview or visit each independent website to explore its public pages.</p>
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
                <p className="mt-4 text-lg text-slate-600">Open a project overview or visit its independent website to see its public pages and features.</p>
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

        <LandingCTA title="Have a challenge you want to address?" description="Share a challenge or early project idea. We can discuss whether a website, software, mobile application, or another digital approach may fit." />
      </main>
      <Footer />
    </div>
  );
};

export default OurWork;
