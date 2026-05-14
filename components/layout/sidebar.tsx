"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Menu,
  ChevronLeft,
  Home,
  Contact,
  CircleUser,
  Search,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/rolesAndPermissions", icon: Users, label: "Roles & Permissions" },
  { href: "/account", icon: CircleUser, label: "Account" },
  { href: "/contact", icon: Contact, label: "Contact" },
  { href: "/enquiry", icon: Search, label: "Enquiry" },

];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState(false);

  const isExpanded = hovered ? true : !collapsed;

  return (
    <div
      className={cn(
        "h-screen bg-white text-gray-800 flex flex-col shadow-lg border-r transition-all duration-300 ease-in-out",
        isExpanded ? "w-64" : "w-16"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Header */}
      <div className="p-2 flex items-center justify-between border-b border-gray-200">
        {isExpanded && (
          <div
            className={cn(
              "flex items-center space-x-2 transition-all duration-300",
              !isExpanded && "justify-center w-full"
            )}
          >
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-md transition-transform duration-300 hover:rotate-6 hover:scale-105">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-800 transition-opacity duration-300">
              AdminPanel
            </span>
          </div>
        )}

        {/* expanded button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-transform duration-300"
        >
          <div
            className={cn(
              "transform transition-transform duration-300",
              collapsed ? "rotate-0" : "rotate-180"
            )}
          >
            {collapsed ? (
              // Show Menu icon only on hover
              hovered ? (
                <Menu className="w-5 h-5" />
              ) : null
            ) : (
              // ChevronLeft always visible when not collapsed
              <ChevronLeft className="w-5 h-5" />
            )}
          </div>
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 pt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center space-x-3 px-3 py-2.5  cursor-pointer transition-all duration-200",
                  isActive
                    ? "bg-orange-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100",
                  !isExpanded && "justify-center px-2"
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 flex-shrink-0 transition-colors duration-300",
                    isActive && "text-white"
                  )}
                />
                {isExpanded && (
                  <span className="font-medium truncate transition-opacity duration-300">
                    {item.label}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {/* <div className="p-4 border-t border-gray-200 text-center">
        {isExpanded ? (
          <p className="text-xs text-gray-500 transition-opacity duration-300">
            Version 2.0.1
          </p>
        ) : (
          <p className="text-xs text-gray-500 transition-opacity duration-300">
            v2.0
          </p>
        )}
      </div> */}
    </div>
  );
}
