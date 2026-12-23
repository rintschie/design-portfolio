"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Folder, House } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { site } from "@/lib/site";

export type NavCompany = {
  slug: string;
  name: string;
  projects: { title: string; href: string }[];
};

function CompanyFolder({ company }: { company: NavCompany }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const active = company.projects.some((p) => p.href === pathname);
  const [open, setOpen] = useState(active);

  // Reveal the folder when one of its projects is opened from elsewhere.
  const [wasActive, setWasActive] = useState(active);
  if (active !== wasActive) {
    setWasActive(active);
    if (active) setOpen(true);
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen} asChild>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton className="group/folder">
            <Folder />
            <span>{company.name}</span>
            <ChevronRight className="ml-auto transition-transform group-data-[state=open]/folder:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub className="mr-0 pr-0">
            {company.projects.map((project) => (
              <SidebarMenuSubItem key={project.href}>
                <SidebarMenuSubButton
                  asChild
                  isActive={project.href === pathname}
                >
                  <Link
                    href={project.href}
                    aria-current={project.href === pathname ? "page" : undefined}
                    onClick={() => setOpenMobile(false)}
                  >
                    <span>{project.title}</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
            {company.projects.length === 0 && (
              <li className="px-2 py-1 text-sm text-muted-foreground">
                Projects coming soon
              </li>
            )}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

export function AppSidebar({ companies }: { companies: NavCompany[] }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  return (
    <Sidebar>
      <SidebarHeader className="h-14 justify-center px-4">
        <Link
          href="/"
          onClick={() => setOpenMobile(false)}
          className="font-heading text-lg font-bold"
        >
          {site.name}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/"}>
                <Link href="/" onClick={() => setOpenMobile(false)}>
                  <House />
                  <span>Overview</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {companies.map((company) => (
                <CompanyFolder key={company.slug} company={company} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size="lg"
              isActive={pathname === "/about"}
            >
              <Link href="/about" onClick={() => setOpenMobile(false)}>
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
                >
                  {site.initials}
                </span>
                <span>About me</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
