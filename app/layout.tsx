import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { AppSidebar } from "@/components/app-sidebar";
import { TopBar } from "@/components/top-bar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getCompanies } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

const clash = localFont({
  variable: "--font-clash",
  src: [
    { path: "./fonts/ClashDisplay-Medium.otf", weight: "500" },
    { path: "./fonts/ClashDisplay-Bold.otf", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: { default: site.title, template: `%s – ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const nav = getCompanies().map(({ slug, name, projects }) => ({
    slug,
    name,
    projects: projects.map(({ title, href }) => ({ title, href })),
  }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${clash.variable} antialiased`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <SidebarProvider
              style={{ "--sidebar-width": "18rem" } as React.CSSProperties}
            >
              <AppSidebar companies={nav} />
              <SidebarInset className="min-w-0">
                <TopBar companies={nav} />
                {children}
              </SidebarInset>
            </SidebarProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
