import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const WebsiteDevelopment: React.FC = () => <ServiceLandingPage content={{
  title: "Website Development",
  intro: "A clear, dependable website can help people understand your organization, find the information they need, and take a useful next step. We build websites around your audience and purpose.",
  description: "Website development for African businesses and organizations, including business websites, landing pages, e-commerce, and content-managed websites.",
  useCases: ["Explain your organization, services, or offer clearly", "Help customers or partners find information and make enquiries", "Present products online through an e-commerce experience"],
  options: ["Business websites and landing pages", "Content-managed websites and e-commerce platforms", "Search-friendly structure, integrations, or analytics where relevant"],
  image: "/web-development-2.png",
  imageAlt: "Website design and development workspace"
}} />;

export default WebsiteDevelopment;
