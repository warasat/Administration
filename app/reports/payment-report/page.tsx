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
import { Download, ChevronDown, DollarSign, TrendingUp } from "lucide-react";
import { ClientChart } from "@/components/charts/ClientChart";
import type { ApexOptions } from "apexcharts";

const payments = [
  { id: 1, invoiceId: "Inv-001", client: "Michael Walker", company: "BrightWave Innovations", type: "Paypal", paidDate: "14 Jan 2024", amount: "$3000" },
  { id: 2, invoiceId: "Inv-002", client: "Sophie Headrick", company: "Stellar Dynamics", type: "Debit Card", paidDate: "21 Jan 2024", amount: "$2500" },
];

export default function PaymentReportPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const chartOptions: ApexOptions = {
    chart: {
      type: "donut",
      height: 350,
    },
    labels: ["Paypal", "Debit Card", "Bank Transfer", "Credit Card"],
    colors: ["#0DCAF0", "#FD3995", "#AB47BC", "#FFC107"],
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

  const chartSeries = [54071, 54071, 32210, 32210];

  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Payment Report"
        items={[
          { label: "Administration" },
          { label: "Reports", href: undefined },
          { label: "Payment Report", href: undefined },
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
            <CardContent className="p-4 border-b pb-2">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Payments</p>
                  <h5 className="text-xl font-semibold">$45,221.45</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center">
                  <DollarSign className="text-primary h-5 w-5" />
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <p className="text-xs text-gray-500 flex items-center">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500">+20.01%</span> from last week
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 border-b pb-2">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending Payments</p>
                  <h5 className="text-xl font-semibold">$45,221.45</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-skyblue bg-skyblue/10 flex items-center justify-center">
                  <DollarSign className="text-skyblue h-5 w-5" />
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <p className="text-xs text-gray-500 flex items-center">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500">+20.01%</span> from last week
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 border-b pb-2">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Failed Payments</p>
                  <h5 className="text-xl font-semibold">$10,470</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-red-500 bg-red-500/10 flex items-center justify-center">
                  <DollarSign className="text-red-500 h-5 w-5" />
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <p className="text-xs text-gray-500 flex items-center">
                  <TrendingUp className="h-3 w-3 text-red-500 mr-1" />
                  <span className="text-red-500">+20.01%</span> from last week
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 border-b pb-2">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Payment Success Rate</p>
                  <h5 className="text-xl font-semibold">90%</h5>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-pink bg-pink/10 flex items-center justify-center">
                  <DollarSign className="text-pink h-5 w-5" />
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <p className="text-xs text-gray-500 flex items-center">
                  <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500">+20.01%</span> from last week
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chart */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-0">
            <div className="flex items-center gap-2">
              <span className="text-red-500">📊</span>
              <CardTitle>Payments By Payment Methods</CardTitle>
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
            <div className="grid grid-cols-2 gap-4 items-center">
              <div className="flex justify-center">
                {mounted && (
                  <ClientChart
                    type="donut"
                    series={chartSeries}
                    options={chartOptions}
                    height={250}
                  />
                )}
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Paypal</p>
                  <h5 className="text-lg font-bold">$54,071</h5>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Debit Card</p>
                  <h5 className="text-lg font-bold">$54,071</h5>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Bank Transfer</p>
                  <h5 className="text-lg font-bold">$32,210</h5>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Credit Card</p>
                  <h5 className="text-lg font-bold">$32,210</h5>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Payment List</CardTitle>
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
                  Payment Type <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Paypal</DropdownMenuItem>
                <DropdownMenuItem>Cash</DropdownMenuItem>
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
                <TableHead>Payment Type</TableHead>
                <TableHead>Paid Date</TableHead>
                <TableHead>Paid Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">{payment.invoiceId}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                      <p className="font-medium text-sm">{payment.client}</p>
                    </div>
                  </TableCell>
                  <TableCell>{payment.company}</TableCell>
                  <TableCell>{payment.type}</TableCell>
                  <TableCell>{payment.paidDate}</TableCell>
                  <TableCell>{payment.amount}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

