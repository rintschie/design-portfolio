# Design portfolio

Next.js, Tailwind CSS and shadcn/ui. Projects are MDX files in `content/`.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Add a project

1. Create a folder inside a company: `content/<company>/<project>/`. The folder name becomes the web address.
2. Put the images in that folder.
3. Add an `index.mdx` file:

```mdx
---
title: Project name
summary: One sentence shown on the overview page and below the title.
client: Client name       # optional
role: UX/UI Designer      # optional, defaults to the company's role
year: 2026                # optional
cover: cover.png          # optional
coverAlt: What the cover image shows
order: 1                  # position in the sidebar
---

Introduction text.

## A heading

More text.

![What the image shows](./image.png "Optional caption")
```

To show images side by side in a scrolling row, wrap them in a gallery. Keep the empty lines:

```mdx
<Gallery label="Prototype screens">

![First screen](./one.png)
![Second screen](./two.png)

</Gallery>
```

## Add a company

Create `content/<company>/company.json`:

```json
{ "name": "Company name", "order": 4, "role": "UX/UI Designer", "period": "2024 – 2026" }
```

`role` and `period` are optional.

## Name and introduction

Your name, initials and the site description are in `lib/site.ts`. The About page is `app/about/page.tsx`.

## Original site

The Webflow version is kept under the Git tag `v1-webflow-original`.
