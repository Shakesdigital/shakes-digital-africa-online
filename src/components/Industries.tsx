
import React from "react";

interface IndustryCardProps {
  icon: string;
  title: string;
  description: string;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
      <img src={icon} alt={title} className="w-14 h-14 mb-4" />
      <h3 className="text-xl font-bold mb-2 text-shakes-blue-dark">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Industries: React.FC = () => {
  const industries = [
    {
      icon: "/placeholder.svg",
      title: "Agriculture",
      description: "Digital tools may help agricultural organizations and businesses manage information, coordinate activities, or connect with audiences, depending on their needs."
    },
    {
      icon: "/placeholder.svg",
      title: "Healthcare",
      description: "Websites, portals, and information systems can support communication or service coordination when they fit the organization and its users."
    },
    {
      icon: "/placeholder.svg",
      title: "Education",
      description: "Websites, content-managed resources, or learning applications may help education providers share information and support specific learning needs."
    },
    {
      icon: "/placeholder.svg",
      title: "Business and commerce",
      description: "Business websites, e-commerce platforms, and tailored software may help organizations present services and manage customer interactions."
    },
    {
      icon: "/placeholder.svg",
      title: "Environment",
      description: "Digital platforms can help environmental organizations share information, coordinate work, or make relevant resources easier to access."
    }
  ];

  return (
    <section id="industries" className="py-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle mx-auto">
            Examples of ways digital applications may support organizations working across different sectors.
          </p>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            These are possible use cases, not a claim of completed sector projects or guaranteed outcomes. The right scope depends on each organization and its users.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <IndustryCard key={index} {...industry} />
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="btn-primary">
            See How We Can Help Your Industry
          </a>
        </div>
      </div>
    </section>
  );
};

export default Industries;
