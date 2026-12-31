import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const MobileAppDevelopment: React.FC = () => <ServiceLandingPage content={{
  title: "Mobile Application Development",
  intro: "A mobile application may help people access a service, complete a task, or share information from a phone. We consider the intended users and conditions before deciding what the app should do.",
  description: "Mobile application development for African organizations and businesses, with offline use, payment links, and integrations considered when they suit the project.",
  useCases: ["Support a mobile-first service or customer experience", "Give field teams a way to collect or access information", "Help users complete a defined task through an app"],
  options: ["Android, iOS, or cross-platform applications", "Offline capabilities and data synchronization where needed", "Payments, notifications, maps, or analytics where relevant"],
  image: "/mobile-app.png",
  imageAlt: "Mobile phone displaying a digital application"
}} />;

export default MobileAppDevelopment;
