import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { StorageService, StorageUploadResult, StorageObjectResult } from "./types";
import {
  getR2S3Config,
  s3GetObject,
  s3HeadObject,
  s3PutObject,
} from "./r2-s3";

export class R2Storage implements StorageService {
  readonly providerName = "r2";

  private async getBucket(): Promise<R2Bucket | null> {
    try {
      const ctx = getCloudflareContext();
      if (ctx?.env?.R2_MEDIA) return ctx.env.R2_MEDIA;
    } catch {
      // In Node.js development without pre-bound worker global, resolve asynchronously via wrangler
    }

    try {
      if (!process.env.NEXT_RUNTIME && typeof window === "undefined") {
        process.env.NEXT_RUNTIME = "nodejs";
      }
      const ctx = await getCloudflareContext({ async: true });
      return ctx?.env?.R2_MEDIA ?? null;
    } catch {
      return null;
    }
  }

  async uploadPDF(folderOrKey: string, buffer: Buffer | Uint8Array): Promise<StorageUploadResult> {
    const filename = `${Date.now()}-${Math.random().toString(36).substring(2)}.pdf`;
    const key = folderOrKey.includes("/") && folderOrKey.endsWith(".pdf")
      ? folderOrKey
      : `papers/${folderOrKey}/${filename}`;

    const bucket = await this.getBucket();
    if (bucket) {
      await bucket.put(key, buffer, {
        httpMetadata: {
          contentType: "application/pdf",
        },
      });
    } else if (getR2S3Config()) {
      await s3PutObject(key, buffer, "application/pdf");
    } else {
      throw new Error("Neither R2_MEDIA binding nor R2 S3 credentials are configured");
    }

    return {
      key,
      url: `/api/media/${key}`,
      provider: "r2",
    };
  }

  async uploadThumbnail(buffer: Buffer | Uint8Array, keyOrFolder?: string): Promise<StorageUploadResult> {
    const filename = `${Date.now()}-${Math.random().toString(36).substring(2)}_thumb.webp`;
    const key = keyOrFolder?.endsWith(".webp")
      ? keyOrFolder
      : `papers/thumbnails/${filename}`;

    const bucket = await this.getBucket();
    if (bucket) {
      await bucket.put(key, buffer, {
        httpMetadata: {
          contentType: "image/webp",
        },
      });
    } else if (getR2S3Config()) {
      await s3PutObject(key, buffer, "image/webp");
    } else {
      throw new Error("Neither R2_MEDIA binding nor R2 S3 credentials are configured");
    }

    return {
      key,
      url: `/api/media/${key}`,
      provider: "r2",
    };
  }

  async getObject(key: string): Promise<StorageObjectResult | null> {
    const bucket = await this.getBucket();
    if (bucket) {
      const obj = await bucket.get(key);
      if (!obj) return null;

      return {
        body: obj.body,
        contentType: obj.httpMetadata?.contentType ?? (key.endsWith(".pdf") ? "application/pdf" : "image/webp"),
        contentLength: obj.size,
        etag: obj.httpEtag,
        lastModified: obj.uploaded,
      };
    }

    if (getR2S3Config()) {
      const res = await s3GetObject(key);
      if (res.status === 404 || !res.ok || !res.body) return null;
      const contentLenHeader = res.headers.get("content-length");
      const lastModHeader = res.headers.get("last-modified");
      return {
        body: res.body,
        contentType: res.headers.get("content-type") ?? (key.endsWith(".pdf") ? "application/pdf" : "image/webp"),
        contentLength: contentLenHeader ? parseInt(contentLenHeader, 10) : 0,
        etag: res.headers.get("etag") ?? undefined,
        lastModified: lastModHeader ? new Date(lastModHeader) : undefined,
      };
    }

    return null;
  }

  async hasObject(key: string): Promise<boolean> {
    const bucket = await this.getBucket();
    if (bucket) {
      const head = await bucket.head(key);
      return head !== null;
    }

    if (getR2S3Config()) {
      const res = await s3HeadObject(key);
      return res.ok;
    }

    return false;
  }
}
