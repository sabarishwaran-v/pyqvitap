import { success, failure } from "@/lib/utils/response";
import { uploadPaper } from "@/lib/services/upload";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const rawFiles = formData.getAll("files").filter(Boolean);
    const isPdf = formData.get("isPdf") === "true";
    const rawThumbnail = formData.get("thumbnail");
    const rawCampus = formData.get("campus");

    if (rawFiles.length === 0) {
      return failure("No files received.", 400);
    }

    if (
      rawFiles.some(
        (entry): entry is string =>
          typeof entry === "string" || !(entry instanceof File),
      )
    ) {
      return failure("Invalid file upload payload.", 400);
    }

    const files = rawFiles as File[];
    if (isPdf && files.length > 1) {
      return failure("Only one PDF file can be uploaded at a time.", 400);
    }

    if (rawThumbnail !== null && !(rawThumbnail instanceof File)) {
      return failure("Invalid thumbnail payload.", 400);
    }

    if (rawCampus !== null && typeof rawCampus !== "string") {
      return failure("Invalid campus value.", 400);
    }

    const thumbnail = rawThumbnail;
    const campus = rawCampus;

    const result = await uploadPaper({ files, isPdf, thumbnail, campus });

    if (!result.success) {
      return failure(result.message, result.status);
    }

    return success(
      { file_url: result.file_url, thumbnail_url: result.thumbnail_url },
      "Created",
      201,
    );
  } catch (error) {
    console.error(error);
    return failure("Failed to upload papers", 500);
  }
}