import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const SMEs: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Small & Growing Businesses",
  intro: "A well-chosen digital tool can help a business present its offer, reach customers, manage orders, or organize everyday work.",
  need: "Every business has different customers and ways of working. We help explore the need first, then consider whether a website, e-commerce experience, mobile application, or custom system is a suitable fit.",
  examples: ["Business and product websites", "E-commerce and customer enquiry experiences", "Custom workflow and reporting tools"],
  whyCards: [
    { title: "Present the business clearly", text: "A business website can explain an offer, answer common questions, and provide practical contact details." },
    { title: "Help customers explore products", text: "Product pages and catalogues can make information easier to browse before a customer gets in touch." },
    { title: "Support online orders", text: "An e-commerce flow may help a business receive and manage orders when its fulfilment process is ready for it." },
    { title: "Organize everyday workflows", text: "Custom software may help with a specific stock, staff, customer, or reporting task after the need is understood." },
    { title: "Connect business tools", text: "Integrations may reduce repeated work when existing systems can be connected safely and practically." },
    { title: "Choose a useful scope", text: "The right solution depends on customers, staff, resources, and the task the business wants to improve." }
  ],
  solutionCards: [
    { title: "Business websites and landing pages", text: "Create a clear online home for services, products, enquiries, and verified business information." },
    { title: "E-commerce platforms", text: "Product listings, order flows, and payment integrations may be considered around the business’s actual sales process." },
    { title: "Custom business software", text: "Purpose-built tools can support selected workflows, records, dashboards, or portals based on user needs." },
    { title: "Mobile applications", text: "A mobile app may suit a recurring customer or staff task, including situations where mobile access matters." }
  ],
  image: "/SME 12.png", imageAlt: "Small business owner working with digital tools", sector: "Small & Medium Enterprises"
}} />;
export default SMEs;
