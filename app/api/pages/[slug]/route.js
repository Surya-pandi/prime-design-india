import { notFound } from "next/navigation";
import { getLegacyPage } from "../../../../lib/pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const page = await getLegacyPage(slug);

  if (!page) {
    notFound();
  }

  return Response.json(page);
}
