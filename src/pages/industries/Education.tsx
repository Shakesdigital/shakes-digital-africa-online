import React from "react";
import { IndustryLandingPage } from "@/components/PositioningPages";
const Education: React.FC = () => <IndustryLandingPage content={{
  title: "Digital Solutions for Education & Learning",
  intro: "Education providers and learning organizations may use digital applications to share learning resources, organize information, or help people access a service.",
  need: "Digital learning tools are useful only when they fit learners, educators, content, and the conditions in which learning happens. The right approach depends on the specific goal and users.",
  examples: ["Learning and resource websites", "Course or learner portals", "Enrollment and communication tools"],
  whyCards: [
    { title: "Make learning information clearer", text: "A website can help learners and families find course, program, or enrollment information." },
    { title: "Organize learning resources", text: "A digital resource library may help educators share materials and make them easier to browse." },
    { title: "Support access to a service", text: "Forms and portals can simplify selected registration, enquiry, or learner support tasks." },
    { title: "Help educators coordinate", text: "A suitable system may organize schedules, class information, or communication around a defined workflow." },
    { title: "Consider learner conditions", text: "Device access, data costs, accessibility, language, and educator capacity should inform the design." },
    { title: "Keep learning human", text: "Digital platforms can support teaching and learning, but do not replace educators or the conditions learners need." }
  ],
  solutionCards: [
    { title: "Learning and resource websites", text: "Present learning information and materials in an organized, accessible structure." },
    { title: "Course and learner portals", text: "A portal could provide a defined group with access to course material, notices, or learning tasks." },
    { title: "Enrollment and enquiry workflows", text: "Online forms may help people ask questions or submit information when the process is suited to digital use." },
    { title: "Communication and administration", text: "A content system or internal tool may help staff manage selected information and updates." }
  ],
  image: "/education.png", imageAlt: "Learning environment illustrating digital education services", sector: "Education"
}} />;
export default Education;
