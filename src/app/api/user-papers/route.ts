import { z } from "zod";
import { getPapersBySubjects } from "@/lib/services/paper";
import { success, failure } from "@/lib/utils/response";

export const dynamic = "force-dynamic";

const userSubjectsSchema = z
  .array(z.string().trim().min(1).max(200))
  .max(100);

export async function POST(req: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return failure("Invalid JSON request body.", 400);
    }

    const parsed = userSubjectsSchema.safeParse(rawBody);
    if (!parsed.success) {
      return failure("Invalid request body. Expected an array of subjects.", 400);
    }

    if (parsed.data.length === 0) {
      return success([]);
    }

    const transformedPapers = await getPapersBySubjects(parsed.data);

    return success(transformedPapers);
  } catch (error) {
    console.error("Error fetching papers:", error);
    return failure("Failed to fetch papers.", 500);
  }
}
