import React, { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import WorkCard from "@/components/WorkCard";
import { workProjects } from "@/data/workProjects";

const WorkCarousel: React.FC = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const move = (direction: -1 | 1) => railRef.current?.scrollBy({ left: direction * railRef.current.clientWidth * 0.82, behavior: "smooth" });

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24" aria-labelledby="home-work-heading">
      <div className="container-custom">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-shakes-teal">Built for real-world use</p>
            <h2 id="home-work-heading" className="mb-4 text-3xl font-bold leading-tight text-shakes-blue-dark sm:text-4xl">A few projects already moving people forward</h2>
            <p className="text-lg leading-relaxed text-slate-600">From tourism and community development to practical business applications, each project starts with a clear need and a digital experience made to meet it.</p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Scroll projects left" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-shakes-blue-dark transition hover:border-shakes-teal hover:bg-shakes-teal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shakes-teal"><ArrowLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Scroll projects right" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-shakes-blue-dark transition hover:border-shakes-teal hover:bg-shakes-teal hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shakes-teal"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>
        <div ref={railRef} className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-5 scroll-smooth sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0" aria-label="Featured projects">
          {workProjects.map((project) => <div key={project.slug} className="w-[min(86vw,390px)] flex-none snap-start sm:w-[min(56vw,410px)] lg:w-[calc((100%-3rem)/3)]"><WorkCard project={project} compact /></div>)}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/our-work" className="btn-outline inline-flex items-center gap-2">Explore all our work <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
};

export default WorkCarousel;
