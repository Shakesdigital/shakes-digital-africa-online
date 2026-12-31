import React from "react";
import { ServiceLandingPage } from "@/components/PositioningPages";

const EcommerceSolutions: React.FC = () => <ServiceLandingPage content={{
  title: "E-commerce Solutions",
  intro: "An online store can help customers browse products, understand an offer, and place orders through a digital channel. We shape e-commerce around your products, customers, and operating needs.",
  description: "E-commerce website development for African businesses, with product catalogues, order workflows, payment integrations, and other options scoped to the project.",
  useCases: ["Present products with useful descriptions and clear prices", "Give customers a way to browse and place orders online", "Connect online orders to the tools and workflows your business uses"],
  options: ["Product catalogues, cart, and order management", "Payment and delivery integrations where available and suitable", "Inventory, customer accounts, or reporting based on project scope"],
  image: "/SME 12.png",
  imageAlt: "Small business products presented through an online store"
}} />;

export default EcommerceSolutions;
