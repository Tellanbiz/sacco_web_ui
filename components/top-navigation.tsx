import React from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface TopNavigationProps {
  breadcrumbs: { label: string; href?: string }[];
  actions?: React.ReactNode;
}

export function TopNavigation({ breadcrumbs, actions }: TopNavigationProps) {
  return (
    <div className="fixed top-0 left-0 right-0 md:left-64 bg-white border-b border-gray-200 z-30 h-16">
      <div className="px-4 md:px-8 h-full">
        <div className="flex items-center justify-end md:justify-between h-full gap-4">
          <div className="hidden md:block">
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={index}>
                    {index === breadcrumbs.length - 1 ? (
                      <BreadcrumbPage>{item.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink href={item.href || "#"}>
                        {item.label}
                      </BreadcrumbLink>
                    )}
                    {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          {actions && (
            <div className="flex items-center space-x-3">{actions}</div>
          )}
        </div>
      </div>
    </div>
  );
}
