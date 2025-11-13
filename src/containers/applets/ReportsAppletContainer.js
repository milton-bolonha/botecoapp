"use client";
import { useBarContext } from "@/context/BarContext";
import { ReportsApplet } from "@/components/applets/ReportsApplet";

export function ReportsAppletContainer() {
  const { reports } = useBarContext();
  
  const handleDownload = (reportId) => {
    console.log("Download relatório:", reportId);
  };
  
  return <ReportsApplet reports={reports} onDownload={handleDownload} />;
}

