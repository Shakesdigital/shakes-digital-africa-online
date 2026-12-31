import React from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, Check, Lightbulb } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { workProjects } from "@/data/workProjects";

type ServicePageContent = {
  title: string;
  intro: string;
  description: string;
  useCases: string[];
  options: string[];
  image: string;
  imageAlt: string;
};

export const ServiceLandingPage: React.FC<{ content: ServicePageContent }> = ({ content }) => (
  <div className="min-h-screen flex flex-col bg-white">
    <Helmet>
      <title>{content.title} | Shakes Digital</title>
      <meta name="description" content={content.description} />
    </Helmet>
    <Navbar />
    <main className="flex-grow">
      <section className="bg-gradient-to-b from-white to-gray-100 py-16 md:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Digital application solutions</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-shakes-blue-dark md:text-5xl">{content.title}</h1>
            <p className="mb-8 text-lg leading-relaxed text-gray-600">{content.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary inline-flex items-center gap-2">Discuss your project <ArrowRight className="h-5 w-5" /></Link>
              <Link to="/services" className="btn-outline">Explore all services</Link>
            </div>
          </div>
          <img src={content.image} alt={content.imageAlt} className="h-[300px] w-full rounded-2xl object-cover shadow-xl md:h-[400px]" />
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Start with the need</p>
            <h2 className="mb-5 text-3xl font-bold text-shakes-blue-dark">A useful fit for the work you need to do</h2>
            <p className="leading-relaxed text-gray-600">We work with African organizations, businesses, and companies to understand the people, context, and intended outcome before recommending a digital approach. Technology can support important work, but lasting development also depends on the people and systems around it.</p>
            <p className="mt-5 rounded-xl border-l-4 border-shakes-teal bg-gray-50 p-5 leading-relaxed text-gray-700">The goal is to make the right task clearer or easier for its intended users. If a digital product is not the right answer, that should be part of the conversation too.</p>
          </div>
          <div className="rounded-2xl bg-gray-50 p-8 md:p-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">What we consider</p>
            <h2 className="mb-5 text-2xl font-bold text-shakes-blue-dark">The people, tasks, and conditions around it</h2>
            <ul className="space-y-4">{content.useCases.map((item) => <li key={item} className="flex gap-3 text-gray-700"><Check className="mt-1 h-5 w-5 shrink-0 text-shakes-teal" /><span>{item}</span></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container-custom">
          <div className="mb-10 max-w-3xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Service capabilities</p><h2 className="text-3xl font-bold text-shakes-blue-dark">Possible parts of a {content.title.toLowerCase()} project</h2><p className="mt-4 leading-relaxed text-gray-600">These are options, not a package. The final scope depends on the goals, users, and existing systems involved.</p></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{content.options.map((item) => <article key={item} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-shakes-teal/10"><Check className="h-5 w-5 text-shakes-teal" /></div><h3 className="font-bold leading-snug text-shakes-blue-dark">{item}</h3><p className="mt-3 text-sm leading-relaxed text-gray-600">Included only when it addresses a defined user or operational need.</p></article>)}</div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="mb-10 max-w-3xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Our design thinking approach</p><h2 className="text-3xl font-bold text-shakes-blue-dark">Keep the user’s goal at the center</h2><p className="mt-4 leading-relaxed text-gray-600">These guideposts help connect the organization’s challenge to a digital solution that can work for the people expected to use it.</p></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[{ number: "01", title: "Understand", text: "Learn about the challenge, intended users, current tasks, and practical context." }, { number: "02", title: "Frame the need", text: "Clarify what the solution should help people do and what constraints matter." }, { number: "03", title: "Explore options", text: "Consider possible workflows and interfaces before deciding what is worth building." }, { number: "04", title: "Build around use", text: "Shape the application to its agreed purpose, then refine details as the work develops." }].map((step) => <article key={step.number} className="relative rounded-xl border border-gray-100 bg-white p-6 shadow-sm"><span className="text-4xl font-bold text-shakes-teal/25">{step.number}</span><h3 className="mt-3 text-xl font-bold text-shakes-blue-dark">{step.title}</h3><p className="mt-3 leading-relaxed text-gray-600">{step.text}</p></article>)}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-gray-500">The exact activities and delivery plan vary with each project. No particular timeline or support package is implied.</p>
        </div>
      </section>
      <section className="bg-shakes-blue-dark py-16 text-white">
        <div className="container-custom flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div><h2 className="text-3xl font-bold">Have a need in mind, or an idea taking shape?</h2><p className="mt-3 max-w-2xl leading-relaxed text-blue-100">Tell us what you are working toward. We can discuss whether a digital application solution is a suitable next step.</p></div>
          <Link to="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-shakes-teal px-6 py-4 font-semibold text-white hover:bg-shakes-teal-dark">Share your project idea <ArrowRight className="h-5 w-5" /></Link>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

type IndustryPageContent = {
  title: string;
  intro: string;
  need: string;
  examples: string[];
  whyCards: { title: string; text: string }[];
  solutionCards: { title: string; text: string }[];
  image: string;
  imageAlt: string;
  sector: string;
};

export const IndustryLandingPage: React.FC<{ content: IndustryPageContent }> = ({ content }) => {
  const projects = workProjects.filter((project) => project.sector === content.sector);
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Helmet><title>{content.title} | Shakes Digital</title><meta name="description" content={content.intro} /></Helmet>
      <Navbar />
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-white to-gray-100 py-16 md:py-24">
          <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
            <div><p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Digital application solutions</p><h1 className="mb-6 text-4xl font-bold leading-tight text-shakes-blue-dark md:text-5xl">{content.title}</h1><p className="mb-8 text-lg leading-relaxed text-gray-600">{content.intro}</p><div className="mb-8 flex flex-wrap gap-2">{content.examples.map((example) => <span key={example} className="rounded-full border border-shakes-teal/20 bg-white px-4 py-2 text-sm font-medium text-shakes-blue-dark">{example}</span>)}</div><div className="flex flex-wrap gap-4"><Link to="/contact" className="btn-primary inline-flex items-center gap-2">Discuss a challenge <ArrowRight className="h-5 w-5" /></Link><Link to="/services" className="btn-outline">Explore services</Link></div></div>
            <img src={content.image} alt={content.imageAlt} className="h-[300px] w-full rounded-2xl object-cover shadow-xl md:h-[400px]" />
          </div>
        </section>
        <section className="bg-white py-16 md:py-20"><div className="container-custom"><div className="mx-auto mb-12 max-w-3xl text-center"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Why digital applications may help</p><h2 className="text-3xl font-bold text-shakes-blue-dark">Technology shaped around {content.sector.toLowerCase()} needs</h2><p className="mt-4 leading-relaxed text-gray-600">{content.need} Digital tools can support a specific part of this work when they fit the people, purpose, and local conditions.</p></div><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{content.whyCards.map((item) => <article key={item.title} className="rounded-xl bg-gray-50 p-7 transition-shadow hover:shadow-md"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-shakes-teal/10"><Lightbulb className="h-6 w-6 text-shakes-teal" /></div><h3 className="text-xl font-bold text-shakes-blue-dark">{item.title}</h3><p className="mt-3 leading-relaxed text-gray-600">{item.text}</p></article>)}</div></div></section>
        <section className="bg-gray-50 py-16 md:py-20"><div className="container-custom"><div className="mb-12 max-w-3xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Possible applications</p><h2 className="text-3xl font-bold text-shakes-blue-dark">Ways digital solutions can support {content.sector.toLowerCase()}</h2><p className="mt-4 leading-relaxed text-gray-600">Each idea below is an example to explore. Project features are selected around actual user needs and agreed scope.</p></div><div className="grid gap-6 md:grid-cols-2">{content.solutionCards.map((item) => <article key={item.title} className="rounded-xl border border-gray-100 bg-white p-7 shadow-sm"><h3 className="text-xl font-bold text-shakes-blue-dark">{item.title}</h3><p className="mt-3 leading-relaxed text-gray-600">{item.text}</p></article>)}</div></div></section>
        <section className="py-16 md:py-20"><div className="container-custom"><div className="mb-10 max-w-3xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">A design thinking approach</p><h2 className="text-3xl font-bold text-shakes-blue-dark">Begin with people and context</h2><p className="mt-4 leading-relaxed text-gray-600">Across sectors, we consider who will use a solution, what they need to do, and which local conditions matter before settling on a digital direction.</p></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[{ title: "Listen to the need", text: "Understand the organization’s goal, the intended users, and the challenge in context." }, { title: "Define the task", text: "Describe what a digital application should help someone do, and what it should not try to solve." }, { title: "Shape an option", text: "Choose an approach and features that match the need, available information, and user conditions." }, { title: "Learn and refine", text: "Use feedback and practical constraints to guide the details as the solution takes shape." }].map((step, i) => <article key={step.title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"><span className="text-3xl font-bold text-shakes-teal/30">0{i + 1}</span><h3 className="mt-3 text-xl font-bold text-shakes-blue-dark">{step.title}</h3><p className="mt-3 leading-relaxed text-gray-600">{step.text}</p></article>)}</div><p className="mt-6 text-sm leading-relaxed text-gray-500">Project activities vary. This design approach does not promise a particular schedule, deliverable, or ongoing support arrangement.</p></div></section>
        {projects.length > 0 && <section className="bg-gray-50 py-16"><div className="container-custom"><p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Selected work</p><h2 className="mb-8 text-3xl font-bold text-shakes-blue-dark">Related projects</h2><div className="grid gap-6 md:grid-cols-2">{projects.map((project) => <Link key={project.slug} to={`/our-work/${project.slug}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><img src={project.image} alt={project.alt} className="h-56 w-full object-cover object-top" /><div className="p-6"><p className="text-sm font-semibold text-shakes-teal">{project.category}</p><h3 className="mt-2 text-xl font-bold text-shakes-blue-dark">{project.name}</h3><p className="mt-3 leading-relaxed text-gray-600">{project.summary}</p><span className="mt-5 inline-flex items-center gap-2 font-semibold text-shakes-blue-dark group-hover:text-shakes-teal">Read project story <ArrowRight className="h-4 w-4" /></span></div></Link>)}</div></div></section>}
        <section className="bg-shakes-blue-dark py-16 text-white"><div className="container-custom flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><h2 className="text-3xl font-bold">Working on a challenge in {content.sector}?</h2><p className="mt-3 max-w-2xl leading-relaxed text-blue-100">Share the need and the people it affects. We can explore whether a locally relevant digital solution could support the work.</p></div><Link to="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-shakes-teal px-6 py-4 font-semibold text-white hover:bg-shakes-teal-dark">Talk with Shakes Digital <ArrowRight className="h-5 w-5" /></Link></div></section>
      </main>
      <Footer />
    </div>
  );
};
