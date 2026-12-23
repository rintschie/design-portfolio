import { Children, isValidElement, type ComponentProps } from "react";
import Image from "next/image";
import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import { getImage } from "@/lib/content";

type Props = { source: string; company: string; project: string };

/** Images on their own line should not be wrapped in a paragraph. */
function Paragraph({ children, ...props }: ComponentProps<"p">) {
  const parts = Children.toArray(children).filter(
    (child) => typeof child !== "string" || child.trim()
  );
  const onlyImages =
    parts.length > 0 &&
    parts.every(
      (child) =>
        isValidElement<{ src?: string }>(child) && Boolean(child.props.src)
    );
  return onlyImages ? <>{parts}</> : <p {...props}>{children}</p>;
}

function Gallery({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="gallery">
      {children}
    </div>
  );
}

function ArticleLink({ href = "", ...props }: ComponentProps<"a">) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  );
}

export async function MdxContent({ source, company, project }: Props) {
  function Figure({ src, alt, title }: ComponentProps<"img">) {
    const image = getImage(company, project, String(src), alt);
    return (
      <figure>
        <Image {...image} alt={image.alt} sizes="(max-width: 768px) 100vw, 720px" />
        {title && <figcaption>{title}</figcaption>}
      </figure>
    );
  }

  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  return (
    <div className="article">
      <Content
        components={{ img: Figure, p: Paragraph, a: ArticleLink, Gallery }}
      />
    </div>
  );
}
