import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

type LandingCTAProps = {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel?: string;
};

const LandingCTA: React.FC<LandingCTAProps> = ({
  eyebrow = "Your idea belongs here",
  title,
  description,
  buttonLabel = "Start a project",
}) => (
  <section className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <div className="container-custom">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b3d52] px-7 py-12 text-white sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-20 lg:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[32rem] w-[32rem] rounded-full border border-teal-200/20 sm:-right-20 sm:-top-56" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-36 -z-10 h-[24rem] w-[24rem] rounded-full border border-teal-200/20 sm:-right-8 sm:-top-44" />
        <div className="max-w-4xl">
          <p className="mb-8 text-sm font-bold uppercase tracking-[0.22em] text-teal-200 sm:text-lg sm:tracking-[0.24em]">{eyebrow}</p>
          <h2 className="max-w-4xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h2>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-slate-200 sm:mt-10 sm:text-2xl lg:text-3xl">{description}</p>
          <Link to="/contact" className="mt-10 inline-flex min-h-16 items-center gap-4 rounded-2xl bg-[#18ad9e] px-7 py-5 text-xl font-bold text-white shadow-lg transition hover:bg-[#13998d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200 sm:mt-12 sm:px-9 sm:text-2xl">
            {buttonLabel}<ArrowUpRight className="h-7 w-7" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default LandingCTA;
