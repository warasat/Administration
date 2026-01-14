"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronRight,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Administration",
    icon: Settings,
    children: [
      {
        title: "Assets",
        children: [
          { title: "Assets", href: "/assets" },
          { title: "Asset Categories", href: "/asset-categories" },
        ],
      },
      {
        title: "Help & Support",
        children: [
          { title: "Knowledge Base", href: "/knowledge-base" },
          { title: "Activities", href: "/activities" },
        ],
      },
      {
        title: "User Management",
        children: [
          { title: "Users", href: "/users" },
          { title: "Roles & Permissions", href: "/roles-permissions" },
        ],
      },
      {
        title: "Reports",
        children: [
          { title: "Expense Report", href: "/reports/expense-report" },
          { title: "Invoice Report", href: "/reports/invoice-report" },
          { title: "Payment Report", href: "/reports/payment-report" },
          { title: "Project Report", href: "/reports/project-report" },
          { title: "Task Report", href: "/reports/task-report" },
          { title: "User Report", href: "/reports/user-report" },
          { title: "Employee Report", href: "/reports/employee-report" },
          { title: "Payslip Report", href: "/reports/payslip-report" },
          { title: "Attendance Report", href: "/reports/attendance-report" },
          { title: "Leave Report", href: "/reports/leave-report" },
          { title: "Daily Report", href: "/reports/daily-report" },
        ],
      },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());

  const toggleDropdown = (title: string) => {
    setOpenDropdowns((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  const isDropdownOpen = (title: string) => {
    return openDropdowns.has(title);
  };

  const isAnyChildActive = (children: any[]): boolean => {
    return children.some((child) => {
      if (child.href) {
        return pathname === child.href;
      }
      if (child.children) {
        return isAnyChildActive(child.children);
      }
      return false;
    });
  };

  return (
    <aside className="w-64 border-r bg-white">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const hasActiveChild = isAnyChildActive(item.children || []);
            const isOpen = isDropdownOpen(item.title) || hasActiveChild;

            return (
              <li key={item.title}>
                <button
                  onClick={() => toggleDropdown(item.title)}
                  className={cn(
                    "w-full flex items-center gap-2 rounded-[5px] px-[15px] py-[10px] text-[15px] font-medium transition-colors",
                    hasActiveChild
                      ? "bg-[rgba(254,159,67,0.08)] text-[#FE9F43]"
                      : "text-[#3B7080] hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      hasActiveChild ? "text-[#FE9F43]" : "text-[#637381]"
                    )}
                  />
                  <span className={cn(
                    hasActiveChild ? "text-[#FE9F43]" : "text-[#4B5563]"
                  )}>{item.title}</span>
                  <ChevronRight
                    className={cn(
                      "ml-auto h-4 w-4 transition-transform",
                      isOpen && "rotate-90"
                    )}
                  />
                </button>
                {item.children && isOpen && (
                  <ul className="ml-[30px] mt-1 space-y-[5px]">
                    {item.children.map((child, childIndex) => {
                      if (child.children) {
                        const isChildOpen = isDropdownOpen(`${item.title}-${child.title}`) || isAnyChildActive(child.children);
                        return (
                          <li key={childIndex}>
                            <button
                              onClick={() => toggleDropdown(`${item.title}-${child.title}`)}
                              className={cn(
                                "w-full flex items-center gap-2 rounded-[5px] px-2 py-2 text-[14px] font-medium transition-colors text-left",
                                isAnyChildActive(child.children)
                                  ? "bg-[rgba(254,159,67,0.08)] text-[#FE9F43]"
                                  : "text-[#111827] hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                              )}
                            >
                              <span>{child.title}</span>
                              <ChevronRight
                                className={cn(
                                  "ml-auto h-3 w-3 transition-transform",
                                  isChildOpen && "rotate-90"
                                )}
                              />
                            </button>
                            {isChildOpen && (
                              <ul className="ml-[20px] mt-1 space-y-[5px]">
                                {child.children.map((subChild) => {
                                  const isSubChildActive = pathname === subChild.href;
                                  return (
                                    <li key={subChild.href} className="rounded-[5px] overflow-hidden">
                                      <Link
                                        href={subChild.href}
                                        className={cn(
                                          "block rounded-[5px] px-2 py-2 text-[14px] font-medium transition-colors",
                                          isSubChildActive
                                            ? "bg-[#E8E9EA] text-[#F26522]"
                                            : "text-[#111827] hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                                        )}
                                      >
                                        {subChild.title}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      } else {
                        const isChildActive = pathname === child.href;
                        return (
                          <li key={child.href} className="rounded-[5px] overflow-hidden">
                            <Link
                              href={child.href}
                              className={cn(
                                "block rounded-[5px] px-2 py-2 text-[14px] font-medium transition-colors",
                                isChildActive
                                  ? "bg-[#E8E9EA] text-[#F26522]"
                                  : "text-[#111827] hover:bg-[rgba(254,159,67,0.08)] hover:text-[#FE9F43]"
                              )}
                            >
                              {child.title}
                            </Link>
                          </li>
                        );
                      }
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

