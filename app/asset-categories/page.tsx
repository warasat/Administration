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
import { Plus, Edit, Trash2, Circle } from "lucide-react";

const categories = [
  { id: 1, name: "Laptops", status: "Active" },
  { id: 2, name: "Mobile Phones", status: "Active" },
  { id: 3, name: "Office Furnitures", status: "Active" },
  { id: 4, name: "Printers", status: "Active" },
  { id: 5, name: "Monitors", status: "Active" },
  { id: 6, name: "Keyboards", status: "Inactive" },
];

export default function AssetCategoriesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumb
        title="Asset Category"
        items={[
          { label: "Administration" },
          { label: "Asset Category", href: undefined },
        ]}
        actions={
          <Button className="d-flex align-items-center">
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Asset Category List</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox />
                  </TableHead>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <h6 className="text-sm font-medium">{category.name}</h6>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={category.status === "Active" ? "success" : "danger"}
                        className="inline-flex items-center"
                      >
                        <Circle className="mr-1 h-2 w-2 fill-current" />
                        {category.status}
                      </Badge>
                    </TableCell>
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
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

