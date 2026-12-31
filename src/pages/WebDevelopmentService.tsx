import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const WebDevelopmentService: React.FC = () => <ServiceLandingPage content={{
  title: "Business Website Development",
  intro: "Your website is often the first place people look for a clear picture of your work. We create business and organization websites that make your services, information, and contact route easy to understand.",
  description: "Business website design and development for African organizations and companies, with content management and e-commerce options where they fit.",
  useCases: ["Build a clear online home for your business or organization", "Present services, projects, or products in a useful structure", "Make it easier for visitors to contact you or continue to a service"],
  options: ["Responsive layouts for phones, tablets, and desktops", "Content management, e-commerce, and forms where needed", "Search basics, analytics, and integrations based on project goals"],
  image: "/web-development-2.png",
  imageAlt: "Website development and digital content planning"
}} />;

export default WebDevelopmentService;
