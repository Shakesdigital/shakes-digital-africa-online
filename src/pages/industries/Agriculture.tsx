import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const Agriculture: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Agriculture & Food Systems",
  intro: "Agricultural organizations and businesses may benefit from digital tools that make information, coordination, or market-facing services easier to use.",
  need: "Agriculture involves different people, seasons, and local conditions. A suitable application should be grounded in the task it is meant to support and the realities of the people who will use it.",
  examples: ["Market information and buyer connections", "Field data collection and reporting", "Order, stock, or workflow tools"],
  whyCards: [
    { title: "Make useful information accessible", text: "A digital service may help people find market, product, or program information relevant to a particular task." },
    { title: "Coordinate work across roles", text: "Tools can help teams, suppliers, or members share selected records and updates when that improves a defined workflow." },
    { title: "Support market-facing activity", text: "Websites and order tools can make products and services easier to present to prospective buyers." },
    { title: "Capture field information", text: "A mobile form or reporting tool may help a team record information gathered during field work." },
    { title: "Fit seasonal realities", text: "The people, timing, devices, and connectivity available to users should influence how an application is designed." },
    { title: "Keep digital scope practical", text: "Technology can support parts of agricultural work, but it cannot replace expertise, infrastructure, or market conditions." }
  ],
  solutionCards: [
    { title: "Market and buyer information", text: "A website or application could organize relevant product, pricing, or buyer information for a defined audience." },
    { title: "Field data and reporting", text: "Mobile forms and dashboards may support selected data collection and reporting needs, subject to appropriate data practices." },
    { title: "Orders and customer communication", text: "Catalogues, order forms, or customer tools can help an organization manage its own sales or service interactions." },
    { title: "Cooperative and operations tools", text: "Portals or workflow systems may help coordinate members, tasks, or records when those needs are clearly understood." }
  ],
  image: "/agriculture.png", imageAlt: "Agricultural landscape illustrating digital applications for food systems", sector: "Agriculture & Food Systems"
}} />;
export default Agriculture;
