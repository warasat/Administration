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
import { Download, ChevronDown, UserCheck, CheckSquare, UserX, TrendingUp } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const dailyAttendance = [
  { id: 1, employee: "John Doe", date: "14 Jan 2024", checkIn: "09:00 AM", checkOut: "06:00 PM", status: "Present" },
  { id: 2, employee: "Jane Smith", date: "14 Jan 2024", checkIn: "-", checkOut: "-", status: "Absent" },
];

export default function DailyReportPage() {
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
    colors: ["#28A745", "#DC3545"],
    tooltip: {
      theme: "light",
    },
    legend: {
      show: true,
      position: "top",
    },
  };

  const chartSeries = [
    {
      name: "Present",
      data: [300, 310, 320, 330, 340, 350, 360, 370, 380, 390, 400, 410],
    },
    {
      name: "Absent",
      data: [15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4],
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Daily Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Daily Report", href: undefined },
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
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Total Present</p>
                  <h4 className="text-2xl font-semibold">300</h4>
                </div>
                <div className="p-2 border-2 border-primary bg-primary/10 rounded-full">
                  <UserCheck className="text-primary h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Completed Tasks</p>
                  <h4 className="text-2xl font-semibold">100</h4>
                </div>
                <div className="p-2 border-2 border-green-500 bg-green-500/10 rounded-full">
                  <CheckSquare className="text-green-500 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Total Absent</p>
                  <h4 className="text-2xl font-semibold">15</h4>
                </div>
                <div className="p-2 border-2 border-red-500 bg-red-500/10 rounded-full">
                  <UserX className="text-red-500 h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Pending Tasks</p>
                  <h4 className="text-2xl font-semibold">125</h4>
                </div>
                <div className="p-2 border-2 border-skyblue bg-skyblue/10 rounded-full">
                  <UserX className="text-skyblue h-5 w-5" />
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
              <CardTitle>Daily Attendance</CardTitle>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500"></div>
                <span className="text-xs">Present</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500"></div>
                <span className="text-xs">Absent</span>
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
          <CardTitle>Daily Attendance List</CardTitle>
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
                  Select Status <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Present</DropdownMenuItem>
                <DropdownMenuItem>Absent</DropdownMenuItem>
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
                <TableHead>Date</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dailyAttendance.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{item.employee}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.checkIn}</TableCell>
                  <TableCell>{item.checkOut}</TableCell>
                  <TableCell>
                    <Badge variant={item.status === "Present" ? "success" : "destructive"}>
                      {item.status}
                    </Badge>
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

