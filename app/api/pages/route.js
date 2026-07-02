import { getPages } from "../../../lib/pages";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export async function GET() {
  const pages = await getPages();

  return Response.json(
    Object.fromEntries(
      Object.entries(pages).map(([slug, page]) => [
        slug,
        {
          footerVariant: page.footerVariant,
          htmlLength: page.html.length
        }
      ])
    )
  );
}
