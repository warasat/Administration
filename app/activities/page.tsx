"use client";

import React from "react";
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
import { Plus, Edit, Trash2, Download, ChevronDown, Phone, Mail, Calendar, CheckSquare } from "lucide-react";

const activities = [
  {
    id: 1,
    title: "We scheduled a meeting for next week",
    type: "Meeting",
    typeColor: "pink",
    dueDate: "16 Jan 2024",
    owner: "Hendry Milner",
    createdDate: "14 Jan 2024",
  },
  {
    id: 2,
    title: "Had conversation with Fred regarding task",
    type: "Calls",
    typeColor: "purple",
    dueDate: "24 Jan 2024",
    owner: "Guilory Berggren",
    createdDate: "21 Jan 2024",
  },
  {
    id: 3,
    title: "Analysing latest time estimation for new project",
    type: "Tasks",
    typeColor: "info",
    dueDate: "23 Feb 2024",
    owner: "Jami Carlile",
    createdDate: "20 Feb 2024",
  },
  {
    id: 4,
    title: "Built landing pages",
    type: "Email",
    typeColor: "warning",
    dueDate: "08 Jul 2024",
    owner: "Newell Egan",
    createdDate: "06 Jul 2024",
  },
  {
    id: 5,
    title: "Discussed budget proposal with Edwin",
    type: "Calls",
    typeColor: "purple",
    dueDate: "05 Sep 2024",
    owner: "Janet Carlson",
    createdDate: "02 Sep 2024",
  },
  {
    id: 6,
    title: "Attach final proposal for upcoming project",
    type: "Tasks",
    typeColor: "info",
    dueDate: "18 Nov 2024",
    owner: "Craig Byrne",
    createdDate: "15 Nov 2024",
  },
  {
    id: 7,
    title: "Regarding latest updates in project",
    type: "Meeting",
    typeColor: "pink",
    dueDate: "12 Dec 2024",
    owner: "Daniel Brown",
    createdDate: "10 Dec 2024",
  },
];

const getActivityIcon = (type: string) => {
  switch (type) {
    case "Calls":
      return Phone;
    case "Email":
      return Mail;
    case "Meeting":
      return Calendar;
    case "Tasks":
      return CheckSquare;
    default:
      return Phone;
  }
};

const getBadgeVariant = (color: string) => {
  switch (color) {
    case "pink":
      return "outline";
    case "purple":
      return "outline";
    case "info":
      return "outline";
    case "warning":
      return "outline";
    default:
      return "outline";
  }
};

export default function ActivitiesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Activity"
        items={[
          { label: "Administration" },
          { label: "Activity List", href: undefined },
        ]}
        actions={
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white mr-2">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                <DropdownMenuItem>Export as Excel</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Activity
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Activity List</CardTitle>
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
                  Activity Type <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Meeting</DropdownMenuItem>
                <DropdownMenuItem>Calls</DropdownMenuItem>
                <DropdownMenuItem>Tasks</DropdownMenuItem>
                <DropdownMenuItem>Email</DropdownMenuItem>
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
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox />
                  </TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Activity Type</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activities.map((activity) => {
                  const Icon = getActivityIcon(activity.type);
                  return (
                    <TableRow key={activity.id}>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-dark font-medium">{activity.title}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getBadgeVariant(activity.typeColor)} className="inline-flex items-center">
                          <Icon className="mr-1 h-3 w-3" />
                          {activity.type}
                        </Badge>
                      </TableCell>
                      <TableCell>{activity.dueDate}</TableCell>
                      <TableCell>{activity.owner}</TableCell>
                      <TableCell>{activity.createdDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

