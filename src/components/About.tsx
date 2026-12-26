
import React from "react";

const About: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-shakes-blue/20 rounded-full z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800"
                alt="Shakes Digital Team building custom software, websites, and mobile apps"
                className="rounded-lg shadow-xl relative z-10"
              />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-shakes-teal/20 rounded-full z-0"></div>
            </div>
          </div>

          <div>
            <h2 className="section-title">About Shakes Digital</h2>
            <p className="text-lg font-medium mb-2 text-shakes-teal">Digital application solutions for inclusive and sustainable growth</p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3 text-shakes-blue-dark">Founder's Story</h3>
                <p className="text-gray-600 mb-4">
                  I started Shakes Digital after working closely with communities and organizations in Uganda, where I saw how practical technology could widen access to opportunity. One question kept returning:
                </p>
                <p className="text-gray-600 mb-4 font-medium italic">
                  "How can digital applications help communities and enterprises respond to the social, economic, and environmental challenges that hold back their growth?"
                </p>
                <p className="text-gray-600 mb-4">
                  That question inspired Shakes Digital. Our core is building digital application solutions: software, websites, and mobile apps designed to solve a defined problem. We also see room to bring in AI, automation, integrations, and digital advisory when they make the solution more useful. The measure is practical progress: better services, stronger livelihoods, more inclusive growth, and responsible care for the environment.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-shakes-teal">Our Mission</h3>
                <p className="text-gray-600">
                  We design and deliver digital application solutions that help businesses, public-interest organizations, and communities address specific challenges. We stay grounded in useful software and applications while drawing on wider digital and AI capabilities where they can improve access, livelihoods, service delivery, environmental outcomes, and pathways out of poverty.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-shakes-teal">Our Objectives</h3>
                <p className="text-gray-600 mb-4">Our objectives guide each digital application solution, from understanding the need to supporting useful results:</p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Research & Understanding</h4>
                      <p className="text-gray-600 text-sm">Understand users, communities, and local conditions before selecting a practical digital approach.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Software, Website & App Development</h4>
                      <p className="text-gray-600 text-sm">Build applications and connected services around specific needs, from access to markets and services to environmental information and operational tools.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Strategic Partnerships</h4>
                      <p className="text-gray-600 text-sm">Partner with local and international organizations to expand the reach and impact of our software, website, and mobile app solutions across African markets.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Digital Inclusion</h4>
                      <p className="text-gray-600 text-sm">Build software, websites, and mobile apps that are accessible, user-friendly, and designed to bridge the digital divide for African communities and businesses.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Measurable Impact</h4>
                      <p className="text-gray-600 text-sm">Continuously monitor and evaluate the business impact of our software, websites, and mobile apps, optimizing for scalability and real-world results across diverse African populations.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold mb-3 text-shakes-teal">Vision Statement</h3>
                    <p className="text-gray-600">We envision communities and organizations using accessible, well-designed technology to expand opportunity, strengthen livelihoods, and support sustainable development.</p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold mb-3 text-shakes-teal">Our Values</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-shakes-blue-dark mb-1">Innovation</h4>
                    <p className="text-gray-600 text-sm">We choose useful technology for the problem and the people who will use it.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-shakes-blue-dark mb-1">Impact-Driven</h4>
                    <p className="text-gray-600 text-sm">Every website and app we build is designed with measurable business and development impact in mind.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-shakes-blue-dark mb-1">Collaboration</h4>
                    <p className="text-gray-600 text-sm">We partner with African businesses and organizations to co-create digital products that truly fit their needs.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-shakes-blue-dark mb-1">Integrity</h4>
                    <p className="text-gray-600 text-sm">Committed to transparent practices, quality delivery, and ethical business conduct across all our projects.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="/contact" className="btn-primary">
                Partner with Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
