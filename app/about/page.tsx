import type { Metadata } from "next";

export const metadata: Metadata = { title: "About me" };

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-[768px] px-6 py-12 md:py-16">
      <h1 className="font-heading text-4xl font-bold md:text-5xl">About me</h1>
      <p className="mt-5 text-lg text-muted-foreground">
        I care about effective user experiences and delightful designs for
        businesses and their clients.
      </p>
    </div>
  );
}
