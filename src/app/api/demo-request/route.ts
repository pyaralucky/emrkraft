import { demoRequestSchema } from "@/lib/schemas";
import { handleSubmission } from "@/lib/submissions";

export const runtime = "nodejs";

export function POST(request: Request) {
  return handleSubmission(request, "demo_request", demoRequestSchema);
}
