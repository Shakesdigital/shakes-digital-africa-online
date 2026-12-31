import React from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const industries = [
  { title: "Tourism & Hospitality", image: "/sustainable-tourism.png", description: "Websites and digital tools can help travelers explore experiences and make enquiries.", link: "/industries/sustainable-tourism", alt: "Tourism landscape" },
  { title: "Renewable Energy", image: "/renewable-energy.png", description: "Digital services may help energy organizations share offers and organize service information.", link: "/industries/renewable-energy", alt: "Renewable energy installation" },
  { title: "Agriculture & Food Systems", image: "/agriculture.png", description: "Applications can support selected information, coordination, and market-facing needs.", link: "/industries/agriculture", alt: "Agricultural landscape" },
  { title: "Nonprofits & Community Organizations", image: "/non-profit.png", description: "Digital tools can help organizations explain their work and support specific operational needs.", link: "/industries/nonprofit", alt: "Community organization setting" },
  { title: "Education & Learning", image: "/education.png", description: "Websites and applications may support access to resources and learning services.", link: "/industries/education", alt: "Learning environment" },
  { title: "Small & Growing Businesses", image: "/SME 12.png", description: "Digital solutions can support product discovery, customer enquiries, orders, or everyday workflows.", link: "/industries/smes", alt: "Small business owner using digital tools" },
  { title: "Health Services", image: "/healthcare.png", description: "Digital applications may support service information and selected administrative workflows.", link: "/industries/healthcare", alt: "Healthcare setting" },
];

const Industries: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Helmet><title>Digital Solutions by Sector | Shakes Digital</title><meta name="description" content="Explore how software, websites, e-commerce, and mobile applications may support specific needs across sectors and organizations in Africa." /></Helmet>
    <Navbar />
    <main className="flex-grow">
      <section className="bg-gradient-to-b from-white to-gray-100 py-16 md:py-24"><div className="container-custom grid items-center gap-12 lg:grid-cols-2"><div><p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-shakes-teal">Sector perspectives</p><h1 className="mb-6 text-4xl font-bold leading-tight text-shakes-blue-dark md:text-5xl">Digital applications shaped around real needs</h1><p className="mb-8 text-lg leading-relaxed text-gray-600">Different organizations face different challenges. We consider the people, purpose, and local context before deciding whether a digital solution can support the work.</p><Link to="/contact" className="btn-primary inline-flex items-center gap-2">Discuss your challenge <ArrowRight className="h-5 w-5" /></Link></div><img src="/industries-hero.png" alt="People using digital tools in a work setting" className="h-[300px] w-full rounded-2xl object-cover shadow-xl md:h-[400px]" /></div></section>
      <section className="py-16 md:py-20"><div className="container-custom"><div className="mb-10 max-w-3xl"><h2 className="text-3xl font-bold text-shakes-blue-dark">Explore by sector</h2><p className="mt-4 leading-relaxed text-gray-600">These pages offer examples of possible digital applications. They are starting points for discussion, not promises that every feature is included or that technology alone can deliver development outcomes.</p></div><div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{industries.map((industry) => <Link key={industry.link} to={industry.link} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"><img src={industry.image} alt={industry.alt} className="h-52 w-full object-cover" /><div className="p-6"><h3 className="text-xl font-bold text-shakes-blue-dark">{industry.title}</h3><p className="mt-3 leading-relaxed text-gray-600">{industry.description}</p><span className="mt-5 inline-flex items-center gap-2 font-semibold text-shakes-teal">Explore this sector <ArrowRight className="h-4 w-4" /></span></div></Link>)}</div></div></section>
    </main>
    <Footer />
  </div>
);

export default Industries;
