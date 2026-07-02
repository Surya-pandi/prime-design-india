import { requireAdmin } from "../../../../lib/admin-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const COLLECTIONS = {
  services: {
    table: "services",
    fields: [
      "title",
      "slug",
      "summary",
      "content_html",
      "image_url",
      "banner_url",
      "sort_order",
      "is_active"
    ]
  },
  gallery: {
    table: "gallery_images",
    fields: ["title", "alt_text", "image_url", "sort_order", "is_active"]
  },
  customers: {
    table: "customers",
    fields: ["name", "logo_url", "website_url", "sort_order", "is_active"]
  },
  team: {
    table: "team_members",
    fields: ["name", "role", "bio", "image_url", "sort_order", "is_active"]
  }
};

function cleanValues(collection, values = {}) {
  const definition = COLLECTIONS[collection];
  if (!definition) return null;

  return Object.fromEntries(
    definition.fields
      .filter((field) => Object.prototype.hasOwnProperty.call(values, field))
      .map((field) => [field, values[field]])
  );
}

function responseError(error, status = 400) {
  return Response.json({ error: error?.message || String(error) }, { status });
}

export async function GET() {
  const session = await requireAdmin();
  if (session.error) return session.error;

  const { admin } = session;
  const [services, gallery, customers, team, homepage] = await Promise.all([
    admin.from("services").select("*").order("sort_order"),
    admin.from("gallery_images").select("*").order("sort_order"),
    admin.from("customers").select("*").order("sort_order"),
    admin.from("team_members").select("*").order("sort_order"),
    admin.from("site_content").select("value").eq("key", "homepage").maybeSingle()
  ]);

  const failed = [services, gallery, customers, team, homepage].find((result) => result.error);
  if (failed) return responseError(failed.error, 500);

  return Response.json({
    services: services.data,
    gallery: gallery.data,
    customers: customers.data,
    team: team.data,
    homepage: homepage.data?.value || null
  });
}

export async function POST(request) {
  const session = await requireAdmin();
  if (session.error) return session.error;

  const payload = await request.json();
  const definition = COLLECTIONS[payload.collection];
  const values = cleanValues(payload.collection, payload.values);

  if (!definition || !values || Object.keys(values).length === 0) {
    return responseError("Invalid collection or empty values.");
  }

  const { data, error } = await session.admin
    .from(definition.table)
    .insert(values)
    .select()
    .single();

  return error ? responseError(error) : Response.json(data, { status: 201 });
}

export async function PATCH(request) {
  const session = await requireAdmin();
  if (session.error) return session.error;

  const payload = await request.json();

  if (payload.collection === "homepage") {
    const { data, error } = await session.admin
      .from("site_content")
      .upsert({ key: "homepage", value: payload.values }, { onConflict: "key" })
      .select("value")
      .single();

    return error ? responseError(error) : Response.json(data.value);
  }

  const definition = COLLECTIONS[payload.collection];
  const values = cleanValues(payload.collection, payload.values);

  if (!definition || !values || !payload.id) {
    return responseError("Invalid update request.");
  }

  const { data, error } = await session.admin
    .from(definition.table)
    .update(values)
    .eq("id", payload.id)
    .select()
    .single();

  return error ? responseError(error) : Response.json(data);
}

export async function DELETE(request) {
  const session = await requireAdmin();
  if (session.error) return session.error;

  const payload = await request.json();
  const definition = COLLECTIONS[payload.collection];

  if (!definition || !payload.id) {
    return responseError("Invalid delete request.");
  }

  const { error } = await session.admin.from(definition.table).delete().eq("id", payload.id);
  return error ? responseError(error) : Response.json({ success: true });
}
