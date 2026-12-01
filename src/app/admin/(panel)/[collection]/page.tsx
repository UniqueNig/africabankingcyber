import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/admin/collections";
import { listItems } from "@/lib/admin/data";
import { CollectionManager } from "@/components/admin/CollectionManager";

type Props = { params: Promise<{ collection: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { collection } = await params;
  return { title: getCollection(collection)?.label ?? "Not found" };
}

export default async function CollectionPage({ params }: Props) {
  const { collection } = await params;
  const config = getCollection(collection);
  if (!config) notFound();

  const items = await listItems(config);
  return (
    <div className="max-w-5xl">
      <h1 className="mb-2 font-display text-3xl font-extrabold text-white">{config.label}</h1>
      <CollectionManager config={config} items={items} />
    </div>
  );
}
