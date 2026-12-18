import { ClientDetail } from "@/components/client-detail";
import { clientSlug, clients } from "@/lib/data";

export function generateStaticParams() {
  return clients.map((c) => ({ slug: clientSlug(c.name) }));
}

export default async function ClientPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ClientDetail slug={slug} />;
}
