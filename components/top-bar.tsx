"use client";

import { usePathname } from "next/navigation";
import type { NavCompany } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar";

const PAGES: Record<string, string> = {
  "/": "Overview",
  "/about": "About me",
};

export function TopBar({ companies }: { companies: NavCompany[] }) {
  const pathname = usePathname();
  const company = companies.find((c) =>
    c.projects.some((p) => p.href === pathname)
  );
  const project = company?.projects.find((p) => p.href === pathname);

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur">
      <SidebarTrigger />
      <Breadcrumb className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          {company && project ? (
            <>
              <BreadcrumbItem className="hidden whitespace-nowrap sm:block">
                {company.name}
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden sm:block" />
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage className="truncate">
                  {project.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </>
          ) : (
            <BreadcrumbItem>
              <BreadcrumbPage>
                {PAGES[pathname] ?? "Page not found"}
              </BreadcrumbPage>
            </BreadcrumbItem>
          )}
        </BreadcrumbList>
      </Breadcrumb>
      <ThemeToggle />
    </header>
  );
}
