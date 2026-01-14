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
import { Download, ChevronDown, TrendingUp, TrendingDown } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const projects = [
  { id: 1, projectId: "PRO-001", name: "Office Management App", leader: "John Doe", team: 5, deadline: "15 Jan 2024", priority: "Low", status: "Active" },
  { id: 2, projectId: "PRO-002", name: "Hospital Administration", leader: "Jane Smith", team: 8, deadline: "25 Jan 2024", priority: "Medium", status: "Active" },
];

export default function ProjectReportPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartOptions: ApexOptions = {
    chart: {
      type: "pie",
      height: 300,
    },
    labels: ["Pending", "On Hold", "Inprogress", "Completed"],
    colors: ["#0DCAF0", "#AB47BC", "#FFC107", "#28A745"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      theme: "light",
    },
  };

  const chartSeries = [30, 10, 20, 40];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Project Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Project Report", href: undefined },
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
              <div className="mb-2">
                <p className="text-sm text-gray-600 mb-1">Total Projects</p>
                <h5 className="text-xl font-semibold">300</h5>
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
                <div className="h-1 bg-pink rounded-full" style={{ width: "70%" }}></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+10.54%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="mb-2">
                <p className="text-sm text-gray-600 mb-1">Completed Projects</p>
                <h5 className="text-xl font-semibold">250</h5>
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
                <div className="h-1 bg-green-500 rounded-full" style={{ width: "80%" }}></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+12.84%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="mb-2">
                <p className="text-sm text-gray-600 mb-1">Pending Projects</p>
                <h5 className="text-xl font-semibold">50</h5>
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
                <div className="h-1 bg-red-500 rounded-full" style={{ width: "20%" }}></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                <span className="text-red-500">-10.75%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="mb-2">
                <p className="text-sm text-gray-600 mb-1">New Projects</p>
                <h5 className="text-xl font-semibold">30</h5>
              </div>
              <div className="w-full h-1 bg-gray-200 rounded-full mb-2">
                <div className="h-1 bg-purple rounded-full" style={{ width: "60%" }}></div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+15.74%</span> from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <div className="flex items-center gap-2">
              <span className="text-red-500">📊</span>
              <CardTitle>Projects By Tasks</CardTitle>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="bg-white">
                  Office Management App <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>PRO-001</DropdownMenuItem>
                <DropdownMenuItem>PRO-002</DropdownMenuItem>
                <DropdownMenuItem>PRO-004</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="flex justify-center">
                {mounted && (
                  <ClientChart
                    type="pie"
                    series={chartSeries}
                    options={chartOptions}
                    height={250}
                  />
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-0">Pending</p>
                  <p className="text-lg font-bold">30%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0">On Hold</p>
                  <p className="text-lg font-bold">10%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0">Inprogress</p>
                  <p className="text-lg font-bold">20%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-0">Completed</p>
                  <p className="text-lg font-bold">40%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Project List</CardTitle>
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
                  Select Priority <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Low</DropdownMenuItem>
                <DropdownMenuItem>Medium</DropdownMenuItem>
                <DropdownMenuItem>High</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  Select Status <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Active</DropdownMenuItem>
                <DropdownMenuItem>Inactive</DropdownMenuItem>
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
                <TableHead>Project ID</TableHead>
                <TableHead>Project Name</TableHead>
                <TableHead>Leader</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{project.projectId}</TableCell>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>{project.leader}</TableCell>
                  <TableCell>{project.team}</TableCell>
                  <TableCell>{project.deadline}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{project.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{project.status}</Badge>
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

