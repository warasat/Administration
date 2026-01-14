"use client";

import React, { useState, useEffect } from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Download, ChevronDown, CalendarX, TrendingUp } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const leaves = [
  { id: 1, employee: "John Doe", leaveType: "Annual", fromDate: "14 Jan 2024", toDate: "16 Jan 2024", days: 3, status: "Approved" },
  { id: 2, employee: "Jane Smith", leaveType: "Casual", fromDate: "21 Jan 2024", toDate: "22 Jan 2024", days: 2, status: "Pending" },
];

export default function LeaveReportPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartOptions: ApexOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
      },
    },
    dataLabels: { enabled: false },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    },
    fill: {
      opacity: 1,
    },
    colors: ["#28A745", "#FFC107", "#111827", "#F26522"],
    tooltip: {
      theme: "light",
    },
    legend: {
      show: true,
      position: "top",
    },
  };

  const chartSeries = [
    { name: "Annual", data: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
    { name: "Casual", data: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
    { name: "Medical", data: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
    { name: "Others", data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Leave Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Leave Report", href: undefined },
        ]}
        actions={
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="bg-white">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Export as PDF</DropdownMenuItem>
              <DropdownMenuItem>Export as Excel</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 4 Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Total Leaves</p>
                  <h4 className="text-2xl font-semibold">15</h4>
                </div>
                <div className="p-2 border-2 border-primary bg-primary/10 rounded-full">
                  <CalendarX className="text-primary h-5 w-5" />
                </div>
              </div>
              <div className="p-2 bg-gray-100 rounded">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-600 mb-0">Last Month</p>
                  <span className="text-xs text-green-500 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +17.02%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Approved Leaves</p>
                  <h4 className="text-2xl font-semibold">15</h4>
                </div>
                <div className="p-2 border-2 border-green-500 bg-green-500/10 rounded-full">
                  <CalendarX className="text-green-500 h-5 w-5" />
                </div>
              </div>
              <div className="p-2 bg-gray-100 rounded">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-600 mb-0">Last Month</p>
                  <span className="text-xs text-green-500 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +17.02%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Pending Requests</p>
                  <h4 className="text-2xl font-semibold">5</h4>
                </div>
                <div className="p-2 border-2 border-skyblue bg-skyblue/10 rounded-full">
                  <CalendarX className="text-skyblue h-5 w-5" />
                </div>
              </div>
              <div className="p-2 bg-gray-100 rounded">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-600 mb-0">Last Month</p>
                  <span className="text-xs text-green-500 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +17.02%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Rejected Leaves</p>
                  <h4 className="text-2xl font-semibold">5</h4>
                </div>
                <div className="p-2 border-2 border-red-500 bg-red-500/10 rounded-full">
                  <CalendarX className="text-red-500 h-5 w-5" />
                </div>
              </div>
              <div className="p-2 bg-gray-100 rounded">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-600 mb-0">Last Month</p>
                  <span className="text-xs text-green-500 flex items-center">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +17.02%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <div className="flex items-center gap-2">
              <span className="text-red-500">📊</span>
              <CardTitle>Leaves</CardTitle>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-green-500"></div>
                <span className="text-xs">Annual</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-warning"></div>
                <span className="text-xs">Casual</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-gray-800"></div>
                <span className="text-xs">Medical</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-primary"></div>
                <span className="text-xs">Others</span>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="bg-white">
                  This Year <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>2024</DropdownMenuItem>
                <DropdownMenuItem>2023</DropdownMenuItem>
                <DropdownMenuItem>2022</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="pt-0">
            {mounted && (
              <ClientChart
                type="bar"
                series={chartSeries}
                options={chartOptions}
                height={350}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Invoice List</CardTitle>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Input
                type="text"
                placeholder="dd/mm/yyyy - dd/mm/yyyy"
                className="pr-8 w-64"
              />
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  $0.00 - $0.00 <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>$3000</DropdownMenuItem>
                <DropdownMenuItem>$2500</DropdownMenuItem>
                <DropdownMenuItem>$2800</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  Select Status <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Paid</DropdownMenuItem>
                <DropdownMenuItem>Sent</DropdownMenuItem>
                <DropdownMenuItem>Partially Paid</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  Sort By : Last 7 Days <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Recently Added</DropdownMenuItem>
                <DropdownMenuItem>Ascending</DropdownMenuItem>
                <DropdownMenuItem>Descending</DropdownMenuItem>
                <DropdownMenuItem>Last Month</DropdownMenuItem>
                <DropdownMenuItem>Last 7 Days</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>From Date</TableHead>
                <TableHead>To Date</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{leave.employee}</TableCell>
                  <TableCell>{leave.leaveType}</TableCell>
                  <TableCell>{leave.fromDate}</TableCell>
                  <TableCell>{leave.toDate}</TableCell>
                  <TableCell>{leave.days}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{leave.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

