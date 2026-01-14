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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Download, ChevronDown, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const expenses = [
  { id: 1, name: "Online Course", date: "14 Jan 2024", method: "Cash", amount: "$3000" },
  { id: 2, name: "Travel", date: "20 Feb 2024", method: "Cheque", amount: "$2800" },
  { id: 3, name: "Office Supplies", date: "15 Mar 2024", method: "Cash", amount: "$3300" },
  { id: 4, name: "Welcome Kit", date: "12 Apr 2024", method: "Cheque", amount: "$3600" },
  { id: 5, name: "Equipment", date: "20 Apr 2024", method: "Cheque", amount: "$2000" },
  { id: 6, name: "Miscellaneous", date: "06 Jul 2024", method: "Cash", amount: "$3400" },
  { id: 7, name: "Payroll", date: "02 Sep 2024", method: "Cheque", amount: "$4000" },
  { id: 8, name: "Cafeteria", date: "15 Nov 2024", method: "Cash", amount: "$4500" },
  { id: 9, name: "Cleaning Supplies", date: "10 Dec 2024", method: "Cheque", amount: "$3800" },
];

export default function ExpenseReportPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartOptions: ApexOptions = {
    chart: {
      type: "area",
      height: 350,
      toolbar: { show: false },
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.7,
        opacityTo: 0.3,
        stops: [0, 90, 100],
      },
    },
    colors: ["#F26522"],
    tooltip: {
      theme: "light",
    },
  };

  const chartSeries = [
    {
      name: "Expense",
      data: [3000, 2800, 3300, 3600, 2000, 3400, 4000, 4500, 3800, 4200, 3900, 4100],
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Expense Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Expense Report", href: undefined },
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
          <Card className="relative overflow-hidden">
            <div className="absolute bottom-0 left-0 opacity-10">
              <div className="w-24 h-24 bg-primary rounded-full"></div>
            </div>
            <CardContent className="p-4 relative">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Expense</p>
                  <h5 className="text-xl font-semibold">$45,221</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center">
                  <DollarSign className="text-primary h-5 w-5" />
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+20.01%</span> from last week
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute bottom-0 left-0 opacity-10">
              <div className="w-24 h-24 bg-green-500 rounded-full"></div>
            </div>
            <CardContent className="p-4 relative">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Approved Expense</p>
                  <h5 className="text-xl font-semibold">$45,221</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-green-500 bg-green-500/10 flex items-center justify-center">
                  <DollarSign className="text-green-500 h-5 w-5" />
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+17.01%</span> from last week
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute bottom-0 left-0 opacity-10">
              <div className="w-24 h-24 bg-skyblue rounded-full"></div>
            </div>
            <CardContent className="p-4 relative">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Net Pay</p>
                  <h5 className="text-xl font-semibold">$45,221.45</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-skyblue bg-skyblue/10 flex items-center justify-center">
                  <DollarSign className="text-skyblue h-5 w-5" />
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                <span className="text-green-500">+10.13%</span> from last week
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute bottom-0 left-0 opacity-10">
              <div className="w-24 h-24 bg-red-500 rounded-full"></div>
            </div>
            <CardContent className="p-4 relative">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Allowances</p>
                  <h5 className="text-xl font-semibold">$45,221.45</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-red-500 bg-red-500/10 flex items-center justify-center">
                  <DollarSign className="text-red-500 h-5 w-5" />
                </div>
              </div>
              <p className="text-xs text-gray-500 flex items-center">
                <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                <span className="text-red-500">-10.17%</span> from last week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <div className="flex items-center gap-2">
              <span className="text-red-500">📊</span>
              <CardTitle>Expense</CardTitle>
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
                type="area"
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
          <CardTitle>Expense List</CardTitle>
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
                  $0.00 - $00 <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>$3800</DropdownMenuItem>
                <DropdownMenuItem>$4500</DropdownMenuItem>
                <DropdownMenuItem>$3400</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  Payment Type <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Cash</DropdownMenuItem>
                <DropdownMenuItem>Cheque</DropdownMenuItem>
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
                <TableHead>Expense Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.map((expense) => (
                <TableRow key={expense.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{expense.name}</TableCell>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>{expense.method}</TableCell>
                  <TableCell>{expense.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

