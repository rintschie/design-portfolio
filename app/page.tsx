import Image from "next/image";
import Link from "next/link";
import { FileText, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCompanies } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  const companies = getCompanies().filter((c) => c.projects.length > 0);

  return (
    <div className="mx-auto w-full max-w-[768px] px-6 py-16 md:py-24">
      <h1 className="font-heading text-4xl font-bold text-balance md:text-5xl">
        Hi! I&apos;m Patrick.
        <br />
        UX/UI Designer
      </h1>
      <p className="mt-5 max-w-prose text-lg text-muted-foreground">
        {site.description}
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button asChild>
          <a href={`mailto:${site.email}`}>
            <Mail /> Write me an email
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={site.cv}>
            <FileText /> Download CV
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={`tel:${site.phone}`}>
            <Phone /> Talk to me
          </a>
        </Button>
      </div>

      {companies.map((company) => (
        <section key={company.slug} className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b pb-3">
            <h2 className="font-heading text-xl font-medium">{company.name}</h2>
            <p className="text-sm text-muted-foreground">
              {[company.role, company.period].filter(Boolean).join(", ")}
            </p>
          </div>
          <ul className="mt-2">
            {company.projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={project.href}
                  className="-mx-3 flex flex-col gap-4 rounded-xl p-3 transition-colors hover:bg-muted sm:flex-row sm:items-center"
                >
                  {project.cover && (
                    <Image
                      {...project.cover}
                      alt=""
                      sizes="(max-width: 640px) 100vw, 220px"
                      className="aspect-video w-full rounded-lg border object-cover sm:w-52"
                    />
                  )}
                  <span className="min-w-0">
                    <span className="block font-medium">{project.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {project.summary}
                    </span>
                    {project.client && (
                      <span className="mt-2 block text-sm">{project.client}</span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
