import { handleContactRequest } from "../../../lib/contact";

export const runtime = "nodejs";

export async function POST(request) {
  return handleContactRequest(request);
}

export async function GET() {
  return Response.json(
    { type: "error", text: "Please submit the contact form with POST." },
    { status: 405 }
  );
}
