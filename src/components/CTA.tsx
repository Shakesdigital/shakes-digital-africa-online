import React from "react";
import LandingCTA from "@/components/LandingCTA";

const CTA = () => {
  return (
    <>
      {/* Our Approach Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-shakes-blue-dark">What can guide a digital project?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-700">
            The right digital approach depends on the challenge, intended users, and local context. We aim to understand those factors before recommending what to build.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-shakes-teal mb-3">The need</h3>
              <p className="text-gray-600">The challenge, intended users, and local context can help shape a suitable approach.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-shakes-teal mb-3">The right tool</h3>
              <p className="text-gray-600">Software, websites, e-commerce, or mobile applications may fit different needs. Features depend on project scope.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-shakes-teal mb-3">The wider effort</h3>
              <p className="text-gray-600">A digital solution can support an organization’s work alongside people, services, and other resources.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <LandingCTA title="Have a challenge you want to address?" description="Share a challenge or early project idea. We can discuss whether a website, software, mobile application, or another digital approach may fit." buttonLabel="Discuss a challenge" />
    </>
  );
};

export default CTA;
