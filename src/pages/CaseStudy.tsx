import React from "react";
import { Navigate } from "react-router-dom";

// The former route rendered placeholder project details. Direct visitors to the
// portfolio, which contains the current project summaries and verified links.
const CaseStudy: React.FC = () => <Navigate to="/our-work" replace />;

export default CaseStudy;
