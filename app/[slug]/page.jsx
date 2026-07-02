import { notFound } from "next/navigation";
import PageShell from "../../components/PageShell";
import CustomersContent from "../../components/CustomersContent";
import GalleryContent from "../../components/GalleryContent";
import ServiceContent from "../../components/ServiceContent";
import TeamSection from "../../components/TeamSection";
import { getLegacyPage } from "../../lib/pages";
import { getCustomers, getGallery, getServiceBySlug, getTeam } from "../../lib/site-data";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const runtime = "nodejs";

export default async function LegacyPage({ params }) {
  const { slug } = await params;
  const legacySlug = `${slug}.php`;
  const page = await getLegacyPage(slug);
  const service = (await getServiceBySlug(legacySlug)) || (await getServiceBySlug(slug));

  if (service?.content_html) {
    return (
      <PageShell page={{ footerVariant: "standard" }}>
        <ServiceContent service={service} />
      </PageShell>
    );
  }

  if (slug === "customers") {
    const customers = await getCustomers();
    if (customers.length) {
      return <PageShell page={{ footerVariant: "standard" }}><CustomersContent customers={customers} /></PageShell>;
    }
  }

  if (slug === "gallery") {
    const images = await getGallery();
    return <PageShell page={{ footerVariant: "gallery" }}><GalleryContent images={images} /></PageShell>;
  }

  if (slug === "team") {
    const members = await getTeam();
    return <PageShell page={{ footerVariant: "standard" }}><div className="wrapper"><TeamSection members={members} /></div></PageShell>;
  }

  if (!page) {
    notFound();
  }

  const team = slug === "about" ? await getTeam() : [];
  return <PageShell page={page} afterContent={<TeamSection members={team} />} />;
}
