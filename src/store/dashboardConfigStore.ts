import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DashboardColors {
    primary: string;
    sidebarBg: string;
    activeItemBg: string;
    hoverItemBg: string;
}

interface ConfigState {
    dashboardName: string;
    dashboardTagline: string;
    dashboardLogo: string;
    colors: DashboardColors;
}

export const useDashboardConfigStore = create<ConfigState>()(
    persist(
        (set, get) => ({
            dashboardName: "Invoicer Pro",
            dashboardTagline: "Your Ultimate Invoicing Solution",
            dashboardLogo: "/images/logo.svg",
            colors: {
                primary: "#6C5DD3", // Nucleus Purple
                sidebarBg: "#F4F7FE", // Subtle Cool Blue Background
                activeItemBg: "#FFFFFF", // Active item White "Card"
                hoverItemBg: "#E6EEFA", // Hover state subtle blue tint
            },
        }),
        {
            name: 'config-store',
            partialize: (state) => ({
                name: state.dashboardName,
                colors: state.colors,
            })
        }
    )
)