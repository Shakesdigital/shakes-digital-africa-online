import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const CustomSoftware: React.FC = () => <ServiceLandingPage content={{
  title: "Custom Software Development",
  intro: "When standard tools do not fit the way your organization works, custom software can bring key tasks, information, and services into a system shaped around your needs.",
  description: "Custom software development for African organizations and businesses. Explore systems, portals, dashboards, and workflow tools shaped around a real operational need.",
  useCases: ["Bring recurring operational workflows into one place", "Give teams or service users a clearer way to access information", "Organize records and reporting around a defined program or business need"],
  options: ["Business systems, portals, or dashboards", "Workflow automation and system integrations", "Analytics, mobile payment connections, or offline support where appropriate"],
  image: "/custom-software.png",
  imageAlt: "Illustration representing custom software development"
}} />;

export default CustomSoftware;
