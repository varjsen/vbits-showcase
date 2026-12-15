import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DatasetView } from "@/components/DatasetView";
import { datasets, getDataset } from "@/data/datasets";
import { siteImageAlt, siteUrl } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return datasets.map((dataset) => ({ slug: dataset.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dataset = getDataset(slug);
  if (!dataset) {
    return { title: "Dataset" };
  }
  const path = `/datasets/${dataset.slug}`;
  return {
    title: dataset.name,
    description: dataset.summary,
    alternates: {
      canonical: path,
    },
    openGraph: {
      url: `${siteUrl}${path}`,
      title: dataset.name,
      description: dataset.summary,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: siteImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${dataset.name} — vbits`,
      description: dataset.summary,
      images: ["/opengraph-image"],
    },
  };
}

export default async function DatasetPage({ params }: PageProps) {
  const { slug } = await params;
  const dataset = getDataset(slug);
  if (!dataset) notFound();
  return <DatasetView dataset={dataset} />;
}
