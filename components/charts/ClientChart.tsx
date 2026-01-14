"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

// Dynamic import with explicit default handling
const Chart = dynamic(
  () => import("react-apexcharts"),
  {
    ssr: false,
    loading: () => <div className="h-[350px] flex items-center justify-center text-gray-400">Loading chart...</div>
  }
);

interface ClientChartProps {
  type: "area" | "bar" | "line" | "pie" | "donut";
  series: ApexOptions["series"];
  options: ApexOptions;
  height?: number | string;
}

export function ClientChart({ type, series, options, height = 350 }: ClientChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-[350px] flex items-center justify-center text-gray-400">Loading chart...</div>;
  }

  return (
    <Chart
      type={type}
      series={series}
      options={options}
      height={height}
    />
  );
}

