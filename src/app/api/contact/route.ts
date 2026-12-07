import { contactSchema } from "@/lib/schemas";
import { handleSubmission } from "@/lib/submissions";

export const runtime = "nodejs";

export function POST(request: Request) {
  return handleSubmission(request, "contact", contactSchema);
}
