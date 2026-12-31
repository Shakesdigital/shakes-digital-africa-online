import React from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet><title>Discuss a Digital Project | Shakes Digital</title><meta name="description" content="Share a challenge, project brief, or early digital application idea with Shakes Digital." /></Helmet>
      <Navbar />
      <main className="flex-grow">
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
