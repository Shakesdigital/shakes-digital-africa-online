import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const Healthcare: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Health Services",
  intro: "Health organizations may use digital applications to organize information, communicate service details, or support selected administrative workflows.",
  need: "Health services require careful attention to people, privacy, safety, and the role of qualified professionals. Any digital tool should fit those requirements and the specific service context.",
  examples: ["Health service information websites", "Appointment or enquiry tools", "Administrative portals and reporting workflows"],
  whyCards: [
    { title: "Clarify service information", text: "A clear website can help people find verified service details and appropriate contact routes." },
    { title: "Organize enquiries", text: "Appointment or enquiry requests may support an existing process when staff can review and respond to them." },
    { title: "Support administrative work", text: "A tailored internal tool can be considered for a specific records, coordination, or reporting workflow." },
    { title: "Make approved guidance easier to find", text: "Well-structured digital information can help people locate service guidance provided by the organization." },
    { title: "Design around privacy", text: "Sensitive information needs suitable access controls, data handling, and clear user expectations." },
    { title: "Keep clinical decisions with professionals", text: "Digital tools may support administration and information access; care decisions remain with qualified providers." }
  ],
  solutionCards: [
    { title: "Health service websites", text: "Present verified service details, practical guidance, and contact information in a clear structure." },
    { title: "Appointment and enquiry tools", text: "Request forms can support a defined intake process, subject to the organization’s review and response arrangements." },
    { title: "Administrative portals", text: "A portal may help authorized staff organize selected operational information and tasks." },
    { title: "Reporting and integrations", text: "Where appropriate, dashboards or integrations can support existing administrative systems and reporting needs." }
  ],
  image: "/healthcare.png", imageAlt: "Healthcare setting illustrating digital support for health services", sector: "Healthcare"
}} />;
export default Healthcare;
