import React from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { Search, Handshake, Coins, LineChart } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet><title>About Shakes Digital | Digital Application Solutions for Africa</title><meta name="description" content="Learn how Shakes Digital approaches locally relevant software, websites, e-commerce, and mobile applications for organizations and businesses working on development challenges." /></Helmet>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-white to-gray-100 pt-24 pb-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-shakes-blue-dark mb-6">
                  Digital Application Solutions for People, Enterprise, and Communities
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8">
                  Shakes Digital helps African organizations, businesses, and companies address social, economic, and environmental challenges in their communities. We design and build locally relevant digital applications and solutions, and develop new ideas where existing options do not meet a need.
                </p>
              </div>
              <div className="lg:pl-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-shakes-teal/20 rounded-full z-0"></div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-shakes-blue/20 rounded-full z-0"></div>
                  <img
                    src="/about-us-hero.png"
                    alt="Digital application interface on a screen"
                    className="rounded-lg shadow-xl relative z-10 w-full object-cover h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are Section */}
        <section className="py-20">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-shakes-blue/20 rounded-full z-0"></div>
                  <img
                    src="/lady-pos.jpg"
                    alt="Business owner using a point-of-sale device"
                    className="rounded-lg shadow-xl relative z-10"
                  />
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-shakes-teal/20 rounded-full z-0"></div>
                </div>
              </div>

              <div>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-shakes-blue-dark">Who We Are</h3>
                    <p className="text-gray-600 mb-4">
                      Shakes Digital is a digital solutions provider and innovation partner. We work with African organizations, businesses, and companies to understand the challenge and intended users before considering software, websites, e-commerce, mobile applications, or other digital approaches.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-shakes-teal">Our Central Goal</h3>
                    <p className="text-gray-600">
                      To build locally relevant digital solutions that support organizations working on social, economic, and environmental challenges, and contribute to inclusive, sustainable development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder story */}
        <section className="py-24 bg-white" aria-labelledby="founder-story-heading">
          <div className="container-custom">
            <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-16">
              <figure className="flex w-full justify-center lg:w-2/5">
                <div className="max-w-md w-full">
                  <img src="/images/IMG_0122.jpeg" alt="Mugisa Dan Byenkya, founder of Shakes Digital" loading="lazy" className="relative z-10 w-full rounded-lg object-cover shadow-xl" />
                  <figcaption className="sr-only">Mugisa Dan Byenkya, Founder of Shakes Digital</figcaption>
                </div>
              </figure>
              <div className="w-full text-gray-700 lg:w-3/5">
                <h2 id="founder-story-heading" className="mb-6 text-3xl font-bold text-shakes-blue-dark">Founder's Story <span className="block text-xl font-semibold text-shakes-teal">Mugisa Dan Byenkya</span></h2>
                <div className="space-y-5 leading-relaxed">
                  <p>My interest in digital technology is connected to a question: how can useful applications support organizations and businesses working on social, economic, and environmental challenges in their communities?</p>
                  <blockquote className="rounded-xl bg-gray-50 p-6 italic text-gray-700">How can useful digital applications help communities and organizations respond to the social, economic, and environmental challenges affecting opportunity and growth?</blockquote>
                  <p>That question guides Shakes Digital. We build software, websites, e-commerce platforms, and mobile applications, and explore new digital ideas when existing options do not fit a need. The aim is to make technology locally relevant and useful to the work people are already doing.</p>
                  <p>Digital tools can support this work, but they are only one part of inclusive and sustainable development.</p>
                </div>
                <a href="/contact" className="btn-primary mt-8 inline-flex items-center gap-2">Discuss a challenge <ArrowRight className="h-5 w-5" /></a>
              </div>
            </div>
          </div>
        </section>

        {/* Our Objectives Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-shakes-blue-dark mb-6">Our Key Objectives</h2>
              <p className="text-lg text-gray-600">These are considerations that can help keep digital work relevant to its audience and purpose.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-shakes-teal/20 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-6 h-6 text-shakes-teal" />
                </div>
                <h4 className="text-lg font-bold mb-3 text-shakes-blue-dark">People and context</h4>
                <p className="text-gray-600 text-sm">Intended users, local conditions, and the challenge can shape what a suitable digital application needs to do.</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-shakes-teal/20 rounded-full flex items-center justify-center mb-4">
                  <Handshake className="w-6 h-6 text-shakes-teal" />
                </div>
                <h4 className="text-lg font-bold mb-3 text-shakes-blue-dark">Useful scope</h4>
                <p className="text-gray-600 text-sm">Project capabilities depend on the organization's goals, users, and available context.</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-shakes-teal/20 rounded-full flex items-center justify-center mb-4">
                  <Coins className="w-6 h-6 text-shakes-teal" />
                </div>
                <h4 className="text-lg font-bold mb-3 text-shakes-blue-dark">Practical technology</h4>
                <p className="text-gray-600 text-sm">Software, websites, e-commerce, and mobile apps can serve different needs when a digital approach fits.</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-shakes-teal/20 rounded-full flex items-center justify-center mb-4">
                  <LineChart className="w-6 h-6 text-shakes-teal" />
                </div>
                <h4 className="text-lg font-bold mb-3 text-shakes-blue-dark">Wider development</h4>
                <p className="text-gray-600 text-sm">Digital tools can contribute to inclusive, sustainable development alongside people, services, and other efforts.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Section */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-shakes-blue-dark mb-6">Three Core Application Services, One Wider Toolkit</h2>
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Custom software, websites, and mobile apps remain our core application work. They can form part of a wider digital and AI solution shaped around each organization's goals.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="/custom-software.png"
                  alt="Custom software development for African businesses and organizations"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-3 text-shakes-blue-dark">Custom Software Development</h4>
                  <p className="text-gray-600 text-sm">Business systems, portals, dashboards, workflow tools, or integrations, scoped to the organization's needs.</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="/web-development-2.png"
                  alt="Website development for African businesses and organizations"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-3 text-shakes-blue-dark">Website Development</h4>
                  <p className="text-gray-600 text-sm">Business websites, e-commerce platforms, landing pages, and content-managed websites shaped around their audiences and goals.</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="/mobile-app.png"
                  alt="Mobile app development for African businesses and communities"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 text-center">
                  <h4 className="text-xl font-bold mb-3 text-shakes-blue-dark">Mobile App Development</h4>
                  <p className="text-gray-600 text-sm">Mobile applications for defined user needs, with offline use, payments, or other capabilities considered when relevant.</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a href="/industries" className="btn-primary inline-flex items-center gap-2">
                Explore Industries We Serve <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>


        <section className="bg-gray-50 py-16">
          <div className="container-custom mx-auto max-w-4xl text-center">
            <h2 className="mb-5 text-3xl font-bold text-shakes-blue-dark">Digital tools in service of wider work</h2>
            <p className="text-lg leading-relaxed text-gray-600">We build practical digital applications for organizations and businesses. They can contribute to development efforts when they fit a real need and work alongside the people, services, and resources that make progress possible.</p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-shakes-blue-dark mb-6">
                Have a challenge or project idea to discuss?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's understand the challenge first, then decide whether an application or a wider digital and AI solution can help.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Partner with Us <ArrowRight className="h-5 w-5" />
                </a>
                <a href="/services" className="btn-outline">
                  Explore Our Services
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
