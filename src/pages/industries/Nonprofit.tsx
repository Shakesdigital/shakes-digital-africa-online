import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const Nonprofit: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Nonprofits & Community Organizations",
  intro: "Organizations working on community priorities can use websites and applications to explain their work, share information, and support selected operational needs.",
  need: "A digital tool can help with a specific part of a program or service. It should support an organization’s work and community priorities, without replacing local knowledge, relationships, or the wider resources needed for lasting change.",
  examples: ["Program and organization websites", "Information or service portals", "Field data and coordination tools"],
  whyCards: [
    { title: "Explain programs and services", text: "A well-organized website can help audiences understand an organization’s focus, current activities, and ways to enquire." },
    { title: "Make information easier to find", text: "Digital resources may provide a clear place for program guidance, service details, or relevant documents." },
    { title: "Coordinate selected tasks", text: "A portal or workflow tool can support a defined administrative or program coordination need." },
    { title: "Capture and organize data", text: "A form or dashboard may help teams collect and review selected information for their work." },
    { title: "Support communication", text: "Email, messaging, or content tools may help an organization keep its audiences informed when appropriate." },
    { title: "Respect people and context", text: "Privacy, consent, accessibility, and local relationships need to shape any digital service for community work." }
  ],
  solutionCards: [
    { title: "Organization and program websites", text: "Present mission, services, program information, and contact routes in a clear and maintainable format." },
    { title: "Information and service portals", text: "A portal may help a defined group access information or complete a task, with access and privacy needs considered." },
    { title: "Field collection and reporting", text: "Mobile forms and reporting views can be explored for specific data workflows, with careful attention to consent and handling." },
    { title: "Donor and engagement tools", text: "Donation or contact flows may be included when requested and when the organization’s processes support them." }
  ],
  image: "/non-profit.png", imageAlt: "Community organization setting illustrating digital tools for nonprofit work", sector: "Non-Profit & Organizations"
}} />;
export default Nonprofit;
