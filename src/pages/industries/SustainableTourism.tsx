import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const SustainableTourism: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Tourism & Hospitality",
  intro: "Tourism businesses and organizations can use websites and digital applications to explain experiences, share destination information, and make it easier for travelers to enquire.",
  need: "Tour operators, guides, and hospitality businesses need clear ways to present their offer and help visitors plan. Digital tools can support discovery and enquiries while leaving the experience and local relationships at the heart of the work.",
  examples: ["Tour and accommodation websites", "Destination and experience guides", "Booking and enquiry tools"],
  whyCards: [
    { title: "Help visitors understand an offer", text: "Clear pages can explain destinations, tour details, accommodation, and practical information before someone makes an enquiry." },
    { title: "Make enquiries easier to manage", text: "A suitable enquiry flow can gather the information a travel business needs to respond to a visitor." },
    { title: "Present local experiences clearly", text: "Digital storytelling can help visitors learn about activities and places while giving the operator control over the information shared." },
    { title: "Support day-to-day coordination", text: "For some teams, internal tools may help organize itineraries, guest information, or recurring operational tasks." },
    { title: "Consider access conditions", text: "Mobile-friendly pages and carefully chosen low-bandwidth features may matter for visitors and staff using varied connections." },
    { title: "Keep wider outcomes in view", text: "Digital promotion can support tourism work, while conservation, local benefit, and visitor experience depend on wider practice." }
  ],
  solutionCards: [
    { title: "Tour and accommodation websites", text: "Present experiences, inclusions, destination details, and ways to enquire in a structure that helps people compare options." },
    { title: "Destination and experience guides", text: "Organize attractions, activities, travel information, or local stories for visitors exploring a place." },
    { title: "Booking and enquiry workflows", text: "Forms, calendars, or booking integrations may be considered when they suit how availability and reservations are managed." },
    { title: "Guest and operations tools", text: "A portal or dashboard may help a team coordinate selected information or tasks, based on its real workflow." }
  ],
  image: "/sustainable-tourism.png", imageAlt: "Tourism landscape illustrating digital services for travel businesses", sector: "Tourism & Hospitality"
}} />;
export default SustainableTourism;
