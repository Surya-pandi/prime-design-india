import { handleApplicationRequest } from "../../../lib/application";

export const runtime = "nodejs";

export async function POST(request) {
  return handleApplicationRequest(request);
}

export async function GET() {
  return Response.json(
    { type: "error", text: "Please submit an application form with POST." },
    { status: 405 }
  );
}
