import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const WebApplicationDevelopment: React.FC = () => <ServiceLandingPage content={{
  title: "Web Application Development",
  intro: "Some services need more than public information pages. A web application can give staff, customers, or community members a secure way to complete tasks and use a service online.",
  description: "Web application development for organizations and businesses, from portals and dashboards to workflow tools tailored to specific users and needs.",
  useCases: ["Create a portal for customers, members, staff, or partners", "Make an existing service or workflow available online", "Bring relevant information and tasks together for a defined user group"],
  options: ["User accounts and role-based access where needed", "Dashboards, forms, and workflow tools", "Integrations, analytics, offline support, or payments when appropriate"],
  image: "/hero-mobile-app.png",
  imageAlt: "Digital application interface representing an online service"
}} />;

export default WebApplicationDevelopment;
