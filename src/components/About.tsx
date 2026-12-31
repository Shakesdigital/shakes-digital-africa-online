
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
                alt="People collaborating around a digital screen"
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
                  That question inspired Shakes Digital. Our core is building digital application solutions: software, websites, e-commerce, and mobile apps designed around a defined need. We can also consider AI, automation, integrations, and digital advisory when they fit the project. These tools can support an organization's work, while lasting change depends on people, services, and wider conditions too.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-3 text-shakes-teal">Our Mission</h3>
                <p className="text-gray-600">
                  We help African organizations, businesses, and companies address social, economic, and environmental challenges in their communities. We design and build locally relevant digital applications and solutions, and develop new ideas where existing options do not meet a need.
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
                    <p className="text-gray-600 text-sm">Work with organizations and businesses to shape digital products around their users, goals, and local context.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Digital Inclusion</h4>
                    <p className="text-gray-600 text-sm">Consider usability, accessibility, devices, and connectivity as part of a project's requirements.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-shakes-teal rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-shakes-blue-dark mb-1">Purposeful Use</h4>
                      <p className="text-gray-600 text-sm">Keep the intended users and the task a digital product is meant to support in view.</p>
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
                    <p className="text-gray-600 text-sm">We connect technology to a defined need and describe intended benefits carefully.</p>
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
