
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
      answer: "Our core work is custom software, websites, and mobile applications designed to solve specific problems. Depending on the need, a project can also include AI-enabled tools, automation, system integration, or digital advisory. We work with businesses, communities, and development organizations across Africa."
    },
    {
      question: "How does Shakes Digital keep technology focused on community needs?",
      answer: "We begin with the people, local conditions, and the challenge. Then we choose an appropriate digital application or service, shape it for real-world use, and aim for practical outcomes such as better access, stronger livelihoods, inclusive economic growth, and environmental care."
    },
    {
      question: "How does Shakes Digital approach website development for African businesses?",
      answer: "Our website development process starts by understanding the people, goals, and conditions around your project. We build fast-loading, mobile-responsive websites suited to African connectivity realities, whether you need an online shop, a community resource, or a clear digital home for your organization."
    },
    {
      question: "What kind of mobile apps does Shakes Digital build for African markets?",
      answer: "We build mobile applications specifically engineered for African markets ,  including business management apps, customer engagement platforms, mobile commerce solutions, field data collection tools, and community engagement apps. Key features include offline functionality for areas with limited connectivity, integration with African mobile payment systems like M-Pesa and MTN Mobile Money, and lightweight designs optimized for devices common across Africa."
    },
    {
      question: "Which industries does Shakes Digital serve with website and mobile app solutions?",
      answer: "Shakes Digital serves 7 key African industries with website and mobile app solutions: (1) Healthcare ,  patient portals and telemedicine apps, (2) Education ,  learning platforms and student management systems, (3) Agriculture ,  farm management and supply chain apps, (4) Fintech ,  digital wallets and payment platforms, (5) Tourism ,  booking websites and travel apps, (6) Non-Profits ,  impact tracking portals and donor management apps, (7) SMEs ,  business websites and e-commerce mobile apps."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEOSchema
        type="Organization"
        title="We Build Digital Application Solutions to Solve Africa's Real-World Development Challenges | Shakes Digital"
        description="Shakes Digital builds purposeful software, websites, and mobile applications, with AI, automation, integrations, and digital advisory where they help solve social, economic, and environmental challenges."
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
                    Business systems, dashboards, portals, workflow automation, and integrations built around the exact way your organization operates and grows.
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
                    From business websites and e-commerce platforms to landing pages and content-managed sites, we build fast web experiences that help African businesses establish trust, acquire customers, and drive revenue.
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
                    Native and cross-platform mobile apps with offline capabilities, mobile payment integration, and analytics, engineered for Africa's mobile-first economy to help businesses engage customers and scale operations.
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
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Research-Driven Development</h4>
                <p className="text-gray-600">We study the challenge, user needs, and local context so the application or service fits the people it is meant to help.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-shakes-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-shakes-blue" />
                </div>
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Built for African Users</h4>
                <p className="text-gray-600">Every software platform, website, and mobile app we create is optimized for African connectivity, devices, and user behaviors</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-shakes-blue-light/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart className="w-10 h-10 text-shakes-blue-light" />
                </div>
                <h4 className="text-xl font-bold text-shakes-blue-dark mb-2">Measurable Business Impact</h4>
                <p className="text-gray-600">Our digital products are designed to deliver real results: more customers, increased revenue, and improved efficiency</p>
              </div>
            </div>

            {/* Impact Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-shakes-blue-dark mb-6">Digital Tools for Inclusive, Sustainable Progress</h3>
                <p className="text-lg text-gray-600 mb-8">
                  From helping a Kampala retailer launch their first e-commerce website to building a custom operations dashboard or a mobile app that connects rural farmers to urban markets, we partner with African businesses to understand their challenges and build the digital products that solve them. Every software platform, website, and mobile app we create is a tool for growth, impact, and economic transformation.
                </p>
                <a href="/about-us" className="btn-primary inline-flex items-center gap-2">
                  Learn More <ArrowRight className="h-5 w-5" />
                </a>
              </div>
              <div>
                <img
                  src="/farmer-2.png"
                  alt="African entrepreneur using mobile technology for business growth"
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
