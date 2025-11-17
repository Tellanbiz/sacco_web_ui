"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import {
  Bell,
  Building2,
  ChevronDown,
  LogOut,
  Search,
  User as UserIcon,
} from "lucide-react";
import { navigationItems } from "./data";
import { User } from "@/lib/services/auth/data";
import { signOutAction } from "@/lib/services/auth/actions";

interface SaccoSidebarProps {
  className?: string;
  user: User;
}

export function SaccoSidebar({ className, user }: SaccoSidebarProps) {
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [expandedItems, setExpandedItems] = useState<string[]>([]); // Start collapsed
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname(); // Get current pathname for active state
  const router = useRouter(); // Router for navigation

  const toggleExpanded = (itemTitle: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemTitle)
        ? prev.filter((item) => item !== itemTitle)
        : [...prev, itemTitle]
    );
  };

  // Auto-expand parent items when their sub-items are active
  useEffect(() => {
    const activeParentTitles: string[] = [];

    navigationItems.forEach((item) => {
      if (item.subItems) {
        const hasActiveSubItem = item.subItems.some(
          (sub) => pathname === sub.href || pathname.startsWith(sub.href + '/')
        );
        if (hasActiveSubItem) {
          activeParentTitles.push(item.title);
        }
      }
    });

    if (activeParentTitles.length > 0) {
      setExpandedItems((prev) => {
        const newExpanded = [...new Set([...prev, ...activeParentTitles])];
        return newExpanded;
      });
    }
  }, [pathname]);

  // Filter navigation items based on search
  const filteredItems = navigationItems.filter((item) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    const titleMatch = item.title.toLowerCase().includes(query);
    const subItemMatch = item.subItems?.some((sub) =>
      sub.title.toLowerCase().includes(query)
    );
    return titleMatch || subItemMatch;
  });

  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 z-40 font-sans flex flex-col",
        className
      )}
    >
      {/* Header */}
      <div className="px-4 pt-4 items-center flex-shrink-0 bg-white">
        <div className="flex items-center space-x-3 pt-4 pb-2 px-2">
          <Building2 className="w-6 h-6 text-blue-600" />

          <div>
            <h1 className="font-bold text-gray-900 text-base tracking-tight">
              GoboPesa
            </h1>
            <p className="text-xs text-gray-500 font-medium">Financial Hub</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 min-h-0">
        <ScrollArea className="h-full py-3">
          <nav className="px-3 space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const hasSubItems = item.subItems && item.subItems.length > 0;
              const hasActiveSubItem = item.subItems?.some(
                (sub) => pathname === sub.href || pathname.startsWith(sub.href + '/')
              );
              
              // Main item is active if:
              // - It has an exact href match AND no active sub-items (to avoid conflicts)
              // - OR it's a parent item with active sub-items
              const isActive = item.href 
                ? (pathname === item.href) && !hasActiveSubItem
                : false;
              const isParentActive = hasActiveSubItem;
              
              const isExpanded = expandedItems.includes(item.title);

              return (
                <div key={item.title} className="mb-1 space-y-2">
                  {item.href ? (
                    <Link href={item.href}>
                      <Button
                        variant="ghost"
                        onClick={() => setActiveItem(item.title)}
                        className={cn(
                          "w-full justify-start h-9 px-3 mb-1 text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium text-sm rounded-lg transition-all group",
                          isActive && "bg-blue-50 text-blue-700 border-blue-500"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-6 w-6 mr-1 transition-all",
                            isActive
                              ? "text-blue-600"
                              : "text-gray-500 group-hover:text-gray-700"
                          )}
                        />
                        <span className="flex-1 text-left">{item.title}</span>
                      </Button>
                    </Link>
                  ) : (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setActiveItem(item.title);
                        if (hasSubItems) {
                          // If not expanded, expand and navigate to first sub-item
                          if (!isExpanded) {
                            toggleExpanded(item.title);
                            // Navigate to the first sub-item
                            if (item.subItems && item.subItems.length > 0) {
                              router.push(item.subItems[0].href);
                            }
                          } else {
                            // If already expanded, just toggle (collapse)
                            toggleExpanded(item.title);
                          }
                        }
                      }}
                      className={cn(
                        "w-full justify-start h-9 px-3 mb-1 text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium text-sm rounded-lg transition-all group",
                        isParentActive &&
                          "bg-blue-50 text-blue-700 border-blue-500"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-6 w-6 mr-1 transition-all",
                          isParentActive
                            ? "text-blue-600"
                            : "text-gray-500 group-hover:text-gray-700"
                        )}
                      />
                      <span className="flex-1 text-left">{item.title}</span>
                      {hasSubItems && (
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-gray-500 transition-transform duration-200",
                            isExpanded ? "rotate-180" : "rotate-0"
                          )}
                        />
                      )}
                    </Button>
                  )}

                  {hasSubItems && isExpanded && (
                    <div className="mt-1 space-y-0.5 ml-3 pl-3 border-l-2 border-gray-200">
                      {item.subItems?.map((subItem) => (
                        <Link key={subItem.title} href={subItem.href}>
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start h-9 pl-3 pr-3 text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium text-sm rounded-lg transition-all group",
                              (pathname === subItem.href || pathname.startsWith(subItem.href + '/')) &&
                                "text-blue-600 hover:text-blue-700"
                            )}
                          >
                            <span className="ml-1 text-left flex items-center">
                              {subItem.title}
                            </span>
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </ScrollArea>
      </div>

      {/* Profile Section */}
      <div className="flex-shrink-0 border-t border-gray-200 bg-white">
        <div className="p-4">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg ring-2 ring-blue-500/20 transition-all group-hover:ring-blue-500/40">
                <UserIcon className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full animate-pulse"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-gray-900 truncate">
                {user.full_name}
              </div>
              <div className="text-xs text-gray-500 font-medium truncate">
                {user.role}
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-100 text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
              title="Logout"
              onClick={async () => {
                await signOutAction();
              }}
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
