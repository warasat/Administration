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
import { Plus, Edit, Trash2, Download, Shield, ChevronDown, Circle } from "lucide-react";

const users = [
  {
    id: 1,
    name: "Anthony Lewis",
    email: "anthony@example.com",
    createdDate: "12 Sep 2024",
    role: "Employee",
    roleColor: "pink",
    status: "Active",
  },
  {
    id: 2,
    name: "Brian Villalobos",
    email: "brian@example.com",
    createdDate: "20 Jul 2024",
    role: "Client",
    roleColor: "purple",
    status: "Active",
  },
  {
    id: 3,
    name: "Thomas Bordelon",
    email: "thomas@example.com",
    createdDate: "20 Jul 2024",
    role: "Client",
    roleColor: "purple",
    status: "Active",
  },
  {
    id: 4,
    name: "Doglas Martini",
    email: "martniwr@example.com",
    createdDate: "10 Apr 2024",
    role: "Employee",
    roleColor: "pink",
    status: "Active",
  },
  {
    id: 5,
    name: "Cameron Drake",
    email: "cameron@example.com",
    createdDate: "29 Aug 2024",
    role: "Client",
    roleColor: "purple",
    status: "Active",
  },
  {
    id: 6,
    name: "Harvey Smith",
    email: "harvey@example.com",
    createdDate: "22 Feb 2024",
    role: "Employee",
    roleColor: "pink",
    status: "Inactive",
  },
  {
    id: 7,
    name: "Michael Walker",
    email: "michael@example.com",
    createdDate: "03 Nov 2024",
    role: "Client",
    roleColor: "purple",
    status: "Active",
  },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Users"
        items={[
          { label: "Administration" },
          { label: "Users", href: undefined },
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
              Add User
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Users List</CardTitle>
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
                  Role <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Employee</DropdownMenuItem>
                <DropdownMenuItem>Client</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white">
                  Status <ChevronDown className="ml-2 h-4 w-4" />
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
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox />
                  </TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Created Date</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-600">
                            {user.name.split(" ").map((n) => n[0]).join("")}
                          </span>
                        </div>
                        <div>
                          <h6 className="font-medium">
                            <a href="#" className="hover:text-primary">
                              {user.name}
                            </a>
                          </h6>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.createdDate}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs px-2 py-1">
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={user.status === "Active" ? "success" : "danger"}
                        className="inline-flex items-center"
                      >
                        <Circle className="mr-1 h-2 w-2 fill-current" />
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Shield className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

