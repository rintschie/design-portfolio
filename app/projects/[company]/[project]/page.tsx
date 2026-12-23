import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { getCompanies, getProject } from "@/lib/content";

type Props = { params: Promise<{ company: string; project: string }> };

export function generateStaticParams() {
  return getCompanies().flatMap((company) =>
    company.projects.map((project) => ({
      company: company.slug,
      project: project.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company, project } = await params;
  const entry = getProject(company, project);
  return entry
    ? { title: entry.project.title, description: entry.project.summary }
    : {};
}

export default async function ProjectPage({ params }: Props) {
  const slugs = await params;
  const entry = getProject(slugs.company, slugs.project);
  if (!entry) notFound();

  const { company, project, body } = entry;
  const facts = [
    ["Client", project.client],
    ["Company", company.name],
    ["Role", project.role ?? company.role],
    ["Year", project.year],
  ].filter(([, value]) => value);

  return (
    // 768px minus the side padding leaves a 720px column.
    <article className="mx-auto w-full max-w-[768px] px-6 py-12 md:py-16">
      <h1 className="font-heading text-4xl font-bold text-balance md:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">{project.summary}</p>
      <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t pt-5 text-sm">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      {project.cover && (
        <Image
          {...project.cover}
          alt={project.cover.alt}
          preload
          sizes="(max-width: 768px) 100vw, 720px"
          className="mt-8 h-auto w-full rounded-xl border"
        />
      )}
      <MdxContent
        source={body}
        company={company.slug}
        project={project.slug}
      />
    </article>
  );
}
