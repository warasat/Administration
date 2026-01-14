"use client";

import React from "react";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, Folder, File } from "lucide-react";

const knowledgeBaseItems = [
  {
    id: 1,
    folder: "Introduction to HRMS",
    count: 6,
    files: [
      "What is an HRMS and Why is it Important?",
      "The Key Features of an HRMS Explained",
      "How HRMS Helps Automate HR Tasks",
      "HRMS Terminology : A Beginner's Guide",
      "Cloud vs On-Premise HRMS vs Hybrid",
    ],
  },
  {
    id: 2,
    folder: "Employee Self-Service (ESS)",
    count: 10,
    files: [
      "How to view & update your personal information",
      "Steps to Apply for Leave via the Employee Portal",
      "How to access and download your payslips",
      "Submitting & Tracking Expense Reimbursements",
      "How to track your attendance and work hours",
    ],
  },
  {
    id: 3,
    folder: "Manager Self-Service (MSS)",
    count: 12,
    files: [
      "How to Approve or Reject Employee Requests",
      "Viewing and managing team attendance",
      "How to conduct performance reviews",
      "Approving expense claims for your team",
      "How to update & view team's work schedules",
    ],
  },
  {
    id: 4,
    folder: "Payroll Management",
    count: 8,
    files: [
      "Understanding Your Payslip Components",
      "How to Set Up Direct Deposit",
      "Tax Deductions and Withholdings Explained",
      "Processing Bonuses and Incentives",
      "Year-End Tax Forms and Reporting",
    ],
  },
  {
    id: 5,
    folder: "Recruitment & Onboarding",
    count: 11,
    files: [
      "Creating and Posting Job Openings",
      "Tracking Applicants and Scheduling Interviews",
      "How to Complete New Hire Onboarding Process",
      "Uploading & Verifying New Employee Documents",
    ],
  },
  {
    id: 6,
    folder: "Performance Management",
    count: 13,
    files: [
      "Setting and Tracking Your Employee Goals",
      "Conducting 360-degree Feedback in Hrms",
      "How to Complete a Performance Review",
      "How to Update Employee Development Plans",
      "Generating Performance Reports and Metrics",
    ],
  },
  {
    id: 7,
    folder: "Reports & Analytics",
    count: 15,
    files: [
      "How to Generate Employee Attendance Reports",
      "Creating Custom Payroll Reports",
      "Analyzing Workforce Metrics in Hrms",
      "How to Track Performance Metrics and KPIs",
      "Viewing and Analyzing Compensation",
    ],
  },
];

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Knowledgebase"
        items={[
          { label: "Administration" },
          { label: "Knowledgebase", href: undefined },
        ]}
      />

      <Card>
        <CardContent className="p-3">
          <div className="flex items-center justify-between">
            <h5 className="text-lg font-semibold">Knowledgebase</h5>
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
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {knowledgeBaseItems.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="flex items-center mb-3">
                <Folder className="h-6 w-6 text-primary mr-2" />
                <a
                  href="#"
                  className="text-dark text-base font-medium truncate hover:text-primary"
                >
                  {item.folder}{" "}
                  <span className="text-primary">({item.count})</span>
                </a>
              </div>
              {item.files.map((file, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index < item.files.length - 1 ? "mb-2 pb-1" : ""
                  }`}
                >
                  <File className="h-4 w-4 mr-1 text-gray-500" />
                  <a
                    href="#"
                    className="text-gray-600 text-sm truncate hover:text-primary"
                  >
                    {file}
                  </a>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

