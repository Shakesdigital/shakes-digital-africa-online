import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const RenewableEnergy: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Renewable Energy",
  intro: "Clean energy providers and organizations may use digital tools to share service information, manage enquiries, and organize operational data around their work.",
  need: "Energy access and environmental progress depend on more than software. Digital applications can support specific parts of the work, such as helping customers understand an offer or helping a team manage information.",
  examples: ["Service and product websites", "Customer enquiry and service request portals", "Operational dashboards and integrations"],
  whyCards: [
    { title: "Explain products and services", text: "A website can help customers understand available products, service areas, and practical requirements." },
    { title: "Make enquiries easier to route", text: "An online enquiry flow may help a provider collect the information it needs to respond." },
    { title: "Support customer service", text: "A portal or service request form can organize selected follow-up tasks where the provider has a process to manage them." },
    { title: "Organize operational information", text: "Dashboards may help teams view selected records or activity relevant to their own operations." },
    { title: "Connect existing tools", text: "Integrations may reduce repeated information handling when the systems and requirements are understood." },
    { title: "Keep environmental claims grounded", text: "Digital tools can support parts of clean energy work; environmental outcomes depend on the wider service and context." }
  ],
  solutionCards: [
    { title: "Product and service websites", text: "Explain offers, service details, verified specifications, and ways to enquire." },
    { title: "Customer enquiry and service tools", text: "Forms or portals may help organize quote requests, service questions, or follow-up tasks." },
    { title: "Operations dashboards", text: "A dashboard can bring selected operational information together for a defined team need." },
    { title: "Payment and system integrations", text: "Payment links or connections to existing systems may be considered where appropriate to the business process." }
  ],
  image: "/renewable-energy.png", imageAlt: "Renewable energy installation illustrating digital support for energy organizations", sector: "Renewable Energy"
}} />;
export default RenewableEnergy;
