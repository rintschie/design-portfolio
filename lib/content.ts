import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";

const CONTENT_DIR = path.join(process.cwd(), "content");
const IMAGE_FILE = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  slug: string;
  company: string;
  href: string;
  title: string;
  summary: string;
  client?: string;
  year?: string;
  role?: string;
  cover?: ProjectImage;
  order: number;
};

export type Company = {
  slug: string;
  name: string;
  role?: string;
  period?: string;
  order: number;
  projects: Project[];
};

function folders(dir: string) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name);
}

function byOrder<T extends { order: number }>(name: (item: T) => string) {
  return (a: T, b: T) => a.order - b.order || name(a).localeCompare(name(b));
}

function readProjectFile(company: string, slug: string) {
  const file = path.join(CONTENT_DIR, company, slug, "index.mdx");
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  for (const field of ["title", "summary"]) {
    if (!data[field]) {
      throw new Error(`content/${company}/${slug}/index.mdx needs a "${field}".`);
    }
  }
  return { data, content };
}

/** Finds an image that sits next to a project's index.mdx. */
export function getImage(
  company: string,
  project: string,
  file: string,
  alt = ""
): ProjectImage {
  const name = file.replace(/^\.\//, "");
  const full = path.join(CONTENT_DIR, company, project, name);
  if (!fs.existsSync(full)) {
    throw new Error(`Image not found: content/${company}/${project}/${name}`);
  }
  const { width, height } = imageSize(fs.readFileSync(full));
  return { src: `/media/${company}/${project}/${name}`, width, height, alt };
}

function getProjectMeta(company: string, slug: string): Project {
  const { data } = readProjectFile(company, slug);
  return {
    slug,
    company,
    href: `/projects/${company}/${slug}`,
    title: data.title,
    summary: data.summary,
    client: data.client,
    year: data.year ? String(data.year) : undefined,
    role: data.role,
    cover: data.cover
      ? getImage(company, slug, data.cover, data.coverAlt)
      : undefined,
    order: data.order ?? 999,
  };
}

/** Every folder in /content with a company.json, including its projects. */
export function getCompanies(): Company[] {
  return folders(CONTENT_DIR)
    .map((slug) => {
      const dir = path.join(CONTENT_DIR, slug);
      const info = JSON.parse(
        fs.readFileSync(path.join(dir, "company.json"), "utf8")
      );
      return {
        slug,
        name: info.name,
        role: info.role,
        period: info.period,
        order: info.order ?? 999,
        projects: folders(dir)
          .filter((p) => fs.existsSync(path.join(dir, p, "index.mdx")))
          .map((p) => getProjectMeta(slug, p))
          .sort(byOrder((p) => p.title)),
      };
    })
    .sort(byOrder((c) => c.name));
}

export function getProject(companySlug: string, projectSlug: string) {
  const company = getCompanies().find((c) => c.slug === companySlug);
  const project = company?.projects.find((p) => p.slug === projectSlug);
  if (!company || !project) return null;
  return {
    company,
    project,
    body: readProjectFile(companySlug, projectSlug).content,
  };
}

/** [company, project, file] for every image, used to serve /media. */
export function getImagePaths(): string[][] {
  return getCompanies().flatMap((company) =>
    company.projects.flatMap((project) =>
      fs
        .readdirSync(path.join(CONTENT_DIR, company.slug, project.slug))
        .filter((file) => IMAGE_FILE.test(file))
        .map((file) => [company.slug, project.slug, file])
    )
  );
}

export function readImage(segments: string[]) {
  const known = getImagePaths().some((p) => p.join("/") === segments.join("/"));
  return known
    ? fs.readFileSync(path.join(CONTENT_DIR, ...segments))
    : null;
}
