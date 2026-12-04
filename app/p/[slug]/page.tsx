import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { getPrototype, prototypes } from "@/app/prototypes/registry";
import { views } from "@/app/prototypes/views";

export function generateStaticParams() {
  return prototypes.map((prototype) => ({ slug: prototype.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prototype = getPrototype(slug);
  if (!prototype) return { title: "Not found" };
  return {
    title: prototype.title,
    description: prototype.summary,
  };
}

export default async function PrototypePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prototype = getPrototype(slug);
  if (!prototype) notFound();

  const View = views[prototype.slug];
  return (
    <Shell title={prototype.title} summary={prototype.summary}>
      <View />
    </Shell>
  );
}
