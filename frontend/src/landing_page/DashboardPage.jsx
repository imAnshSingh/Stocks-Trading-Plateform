import React, { useEffect } from "react";

const DashboardPage = () => {
  const dashboardUrl = import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5174";

  useEffect(() => {
    window.location.replace(dashboardUrl);
  }, [dashboardUrl]);

  return null;
};

export default DashboardPage;
