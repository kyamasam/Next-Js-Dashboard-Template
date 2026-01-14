"use client";

import { useDashboardConfigStore } from "@/store";
import { useEffect } from "react";

export const DynamicMetadata = () => {
  const { dashboardName, dashboardTagline } = useDashboardConfigStore();

  useEffect(() => {
    // Update document title dynamically
    document.title = `${dashboardName} - Invoice Manager`;

    // Update meta description if it exists
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", dashboardTagline);
    }
  }, [dashboardName, dashboardTagline]);

  return null;
};
