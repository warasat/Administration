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
import { Download, ChevronDown, FileText, TrendingUp } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const invoices = [
  { id: 1, invoiceId: "Inv-001", client: "Michael Walker", company: "BrightWave Innovations", createdDate: "14 Jan 2024", dueDate: "15 Jan 2024", amount: "$3000", status: "Paid" },
  { id: 2, invoiceId: "Inv-002", client: "Sophie Headrick", company: "Stellar Dynamics", createdDate: "21 Jan 2024", dueDate: "25 Jan 2024", amount: "$2500", status: "Sent" },
  { id: 3, invoiceId: "Inv-003", client: "John Doe", company: "Tech Solutions", createdDate: "28 Jan 2024", dueDate: "30 Jan 2024", amount: "$4000", status: "Partially Paid" },
];

export default function InvoiceReportPage() {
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
      name: "Invoice",
      data: [600, 550, 650, 700, 600, 750, 800, 850, 900, 800, 750, 900],
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Invoice Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Invoice Report", href: undefined },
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 6 Cards */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Invoice</p>
                <h5 className="text-xl font-semibold">600</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center">
                <FileText className="text-primary h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Partially Paid</p>
                <h5 className="text-xl font-semibold">80</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-warning bg-warning/10 flex items-center justify-center">
                <FileText className="text-warning h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Paid Invoices</p>
                <h5 className="text-xl font-semibold">450</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-green-500 bg-green-500/10 flex items-center justify-center">
                <FileText className="text-green-500 h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Overdue Invoices</p>
                <h5 className="text-xl font-semibold">40</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-purple bg-purple/10 flex items-center justify-center">
                <FileText className="text-purple h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Unpaid Invoices</p>
                <h5 className="text-xl font-semibold">150</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-red-500 bg-red-500/10 flex items-center justify-center">
                <FileText className="text-red-500 h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex flex-wrap items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Revenue</p>
                <h5 className="text-xl font-semibold">$25,340</h5>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-skyblue bg-skyblue/10 flex items-center justify-center">
                <FileText className="text-skyblue h-5 w-5" />
              </div>
              <Badge variant="success" className="text-xs">+19.01%</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <div className="lg:col-span-5">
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
                  $0.00 - $00 <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>$10 - $20</DropdownMenuItem>
                <DropdownMenuItem>$20 - $30</DropdownMenuItem>
                <DropdownMenuItem>$30 - $40</DropdownMenuItem>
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
                <TableHead>Invoice ID</TableHead>
                <TableHead>Client Name</TableHead>
                <TableHead>Company Name</TableHead>
                <TableHead>Created Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{invoice.invoiceId}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                      <div>
                        <p className="font-medium text-sm">{invoice.client}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{invoice.company}</TableCell>
                  <TableCell>{invoice.createdDate}</TableCell>
                  <TableCell>{invoice.dueDate}</TableCell>
                  <TableCell>{invoice.amount}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{invoice.status}</Badge>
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

