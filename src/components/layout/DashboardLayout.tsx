import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background bg-grid">
      <AppSidebar />
      <div className="ml-[220px]">{children}</div>
    </div>
  );
};

export default DashboardLayout;
