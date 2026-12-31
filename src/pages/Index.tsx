
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { Search, Users, BarChart, ArrowRight, Code, Lightbulb } from "lucide-react";
import Hero from "@/components/Hero";
import SEOSchema from "@/components/SEOSchema";
import WorkCarousel from "@/components/WorkCarousel";

const Index: React.FC = () => {
  // FAQ Data for Schema and Display
  const faqs = [
    {
      question: "What digital application solutions does Shakes Digital offer?",
      answer: "We design and build custom software, business websites, e-commerce platforms, and mobile applications. AI-enabled tools, automation, integrations, or digital advisory may also be considered when they suit the need."
    },
    {
      question: "How does Shakes Digital keep technology focused on community needs?",
      answer: "We aim to understand the people, context, and challenge before recommending an approach. A digital solution can support an organization’s work, but outcomes also depend on the people, services, and wider conditions around it."
    },
    {
      question: "How does Shakes Digital approach website development for African businesses?",
      answer: "We build business and organization websites, landing pages, e-commerce platforms, and content-managed websites. Scope and features depend on your audience, goals, and project needs."
    },
    {
      question: "What kind of mobile apps does Shakes Digital build for African markets?",
      answer: "Mobile applications can support a defined user or service need. A project may include offline use, payment connections, notifications, or field data features when those capabilities are relevant."
    },
    {
      question: "Who does Shakes Digital work with?",
      answer: "We work with African organizations, businesses, and companies. The right digital solution depends on the need, intended users, and context of each project."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEOSchema
        type="Organization"
        title="Digital Application Solutions for African Development | Shakes Digital"
        description="Shakes Digital helps African organizations and businesses address social, economic, and environmental challenges with locally relevant software, websites, e-commerce, and mobile applications."
        url="https://shakesdigital.com/"
        image="https://shakesdigital.com/hero-mobile-app.png"
        faq={faqs}
        breadcrumbs={[
          { name: "Home", url: "https://shakesdigital.com/" }
        ]}
      />
      <Navbar />
      <main className="flex-grow">
        <Hero />

        {/* Core Services Section */}
        <section className="py-20 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-shakes-blue-dark mb-6">Digital Application Solutions at the Core</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Custom software, websites, and mobile apps are our core application work. They sit within a wider digital and AI toolkit, applied when it helps address the challenge in front of us.
              </p>
            </div>

            {/* Core Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
              <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
                <img
                  src="/custom-software.png"
                  alt="Custom software development for African businesses"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-shakes-blue-dark mb-3 text-center">Custom Software Development</h3>
                  <p className="text-gray-600 text-sm text-center mb-4">
                    Custom software may support operational workflows, information access, or service delivery. Project scope follows the needs and intended users.
                  </p>
                  <a href="/services/custom-software" className="btn-outline w-full text-center block">Learn More</a>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
                <img
                  src="/web-development-2.png"
                  alt="Website development for African businesses"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-shakes-blue-dark mb-3 text-center">Website Development</h3>
                  <p className="text-gray-600 text-sm text-center mb-4">
                    From business websites and e-commerce platforms to landing pages and content-managed sites, we create digital experiences around your audience, information, and business goals.
                  </p>
                  <a href="/services/web-development" className="btn-outline w-full text-center block">Learn More</a>
                </div>
              </div>

              <div className="bg-white border-2 border-gray-100 rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
                <img
                  src="/mobile-app.png"
                  alt="Mobile app development for African businesses"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-shakes-blue-dark mb-3 text-center">Mobile App Development</h3>
                  <p className="text-gray-600 text-sm text-center mb-4">
                    Mobile applications designed around a defined user or service need. Offline access, payment connections, and analytics may be considered when relevant.
                  </p>
                  <a href="/services/mobile-app-development" className="btn-outline w-full text-center block">Learn More</a>
                </div>
              </div>
            </div>

            {/* Our Approach */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <div className="text-center">
                <div className="w-20 h-20 bg-shakes-teal/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-shakes-teal" />
                </div>
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Start with the Need</h4>
                <p className="text-gray-600">The intended users, local context, and challenge can help shape which digital approach is suitable.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-shakes-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-shakes-blue" />
                </div>
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Locally Relevant by Design</h4>
                <p className="text-gray-600">Applications and services should reflect their audience, context, and practical conditions.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-shakes-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart className="w-10 h-10 text-shakes-blue-light" />
                </div>
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Technology in a Wider Effort</h4>
                <p className="text-gray-600">Digital tools can support an organization’s work. Lasting development depends on people, services, and wider conditions too.</p>
              </div>
            </div>

            {/* Impact Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-shakes-blue-dark mb-6">Digital Tools for Inclusive, Sustainable Progress</h3>
                <p className="text-lg text-gray-600 mb-8">
                  Our work spans travel websites, a community development organization website, and a marketing application. Each project has a different audience and purpose. We bring that same focus on context to new software, websites, e-commerce platforms, and mobile applications.
                </p>
                <a href="/about-us" className="btn-primary inline-flex items-center gap-2">
                  Learn More <ArrowRight className="h-5 w-5" />
                </a>
              </div>
              <div>
                <img
                  src="/farmer-2.png"
                  alt="Entrepreneur using a mobile device"
                  className="rounded-lg shadow-xl w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <WorkCarousel />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
