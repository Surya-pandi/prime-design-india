import PageShell from "../components/PageShell";
import HomeContent from "../components/HomeContent";
import { getLegacyPage } from "../lib/pages";
import { getHomepageContent, getServices } from "../lib/site-data";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export default async function HomePage() {
  const [page, content, services] = await Promise.all([
    getLegacyPage("index.php"),
    getHomepageContent(),
    getServices({ fallback: false })
  ]);

  if (!content || !services.length) {
    return <PageShell page={page} />;
  }

  return (
    <PageShell page={{ footerVariant: "home" }}>
      <HomeContent content={content} services={services} />
    </PageShell>
  );
}
