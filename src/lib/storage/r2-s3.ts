/**
 * Zero-dependency S3-compatible Cloudflare R2 client using AWS Signature V4 (Web Crypto).
 * Enables full R2 read/write/range/conditional support when running outside Cloudflare
 * Workers (e.g., Azure Linux VM, Docker, standalone Node.js).
 */

export interface R2S3Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
}

export function getR2S3Config(): R2S3Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName) {
    return null;
  }

  return { accountId, accessKeyId, secretAccessKey, bucketName };
}

function toHex(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < view.length; i++) {
    out += view[i]!.toString(16).padStart(2, "0");
  }
  return out;
}

async function sha256Hex(data: Uint8Array | string): Promise<string> {
  const encoded = typeof data === "string" ? new TextEncoder().encode(data) : data;
  const copy = new Uint8Array(encoded.byteLength);
  copy.set(encoded);
  const digest = await crypto.subtle.digest("SHA-256", copy);
  return toHex(digest);
}

async function hmacSha256(
  key: Uint8Array | string,
  data: string
): Promise<Uint8Array> {
  const rawKey = typeof key === "string" ? new TextEncoder().encode(key) : key;
  const keyCopy = new Uint8Array(rawKey.byteLength);
  keyCopy.set(rawKey);
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyCopy,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    new TextEncoder().encode(data)
  );
  return new Uint8Array(sig);
}

function encodeR2ObjectKey(key: string): string {
  return key
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
}

function formatAmzDates(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  return {
    amzDate: iso,
    dateStamp: iso.slice(0, 8),
  };
}

async function signedR2Fetch(opts: {
  method: "GET" | "HEAD" | "PUT";
  key: string;
  body?: Uint8Array;
  extraHeaders?: Record<string, string>;
}): Promise<Response> {
  const cfg = getR2S3Config();
  if (!cfg) {
    throw new Error("Cloudflare R2 S3 credentials are not configured in environment");
  }

  const host = `${cfg.accountId}.r2.cloudflarestorage.com`;
  const canonicalUri = `/${encodeURIComponent(cfg.bucketName)}/${encodeR2ObjectKey(opts.key)}`;
  const url = `https://${host}${canonicalUri}`;

  const { amzDate, dateStamp } = formatAmzDates(new Date());
  const payloadHash = opts.body ? await sha256Hex(opts.body) : "UNSIGNED-PAYLOAD";

  const headersMap: Record<string, string> = {
    host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  };

  if (opts.extraHeaders) {
    for (const [k, v] of Object.entries(opts.extraHeaders)) {
      if (v !== undefined && v !== "") {
        headersMap[k.toLowerCase()] = v.trim();
      }
    }
  }

  const sortedHeaderKeys = Object.keys(headersMap).sort();
  const canonicalHeaders =
    sortedHeaderKeys.map((k) => `${k}:${headersMap[k]}\n`).join("") + "";
  const signedHeaders = sortedHeaderKeys.join(";");

  const canonicalRequest = [
    opts.method,
    canonicalUri,
    "", // empty query string
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/auto/s3/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = await hmacSha256(`AWS4${cfg.secretAccessKey}`, dateStamp);
  const kRegion = await hmacSha256(kDate, "auto");
  const kService = await hmacSha256(kRegion, "s3");
  const kSigning = await hmacSha256(kService, "aws4_request");
  const signature = toHex(await hmacSha256(kSigning, stringToSign));

  const authorization =
    `AWS4-HMAC-SHA256 Credential=${cfg.accessKeyId}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const fetchHeaders = new Headers();
  for (const k of sortedHeaderKeys) {
    if (k !== "host") {
      fetchHeaders.set(k, headersMap[k]!);
    }
  }
  fetchHeaders.set("Authorization", authorization);

  let requestBody: BodyInit | undefined;
  if (opts.body) {
    const bodyCopy = new Uint8Array(opts.body.byteLength);
    bodyCopy.set(opts.body);
    requestBody = bodyCopy;
  }

  return fetch(url, {
    method: opts.method,
    headers: fetchHeaders,
    body: requestBody,
  });
}

export async function s3PutObject(
  key: string,
  buffer: Buffer | Uint8Array,
  contentType: string
): Promise<void> {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const res = await signedR2Fetch({
    method: "PUT",
    key,
    body: bytes,
    extraHeaders: {
      "content-type": contentType,
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`R2 S3 PUT failed (${res.status}): ${text}`);
  }
}

export async function s3GetObject(
  key: string,
  reqHeaders?: Headers
): Promise<Response> {
  const forwardHeaders: Record<string, string> = {};
  if (reqHeaders) {
    for (const h of [
      "range",
      "if-none-match",
      "if-modified-since",
      "if-match",
      "if-unmodified-since",
    ]) {
      const val = reqHeaders.get(h);
      if (val) forwardHeaders[h] = val;
    }
  }

  return signedR2Fetch({
    method: "GET",
    key,
    extraHeaders: forwardHeaders,
  });
}

export async function s3HeadObject(
  key: string,
  reqHeaders?: Headers
): Promise<Response> {
  const forwardHeaders: Record<string, string> = {};
  if (reqHeaders) {
    for (const h of ["if-none-match", "if-modified-since"]) {
      const val = reqHeaders.get(h);
      if (val) forwardHeaders[h] = val;
    }
  }

  return signedR2Fetch({
    method: "HEAD",
    key,
    extraHeaders: forwardHeaders,
  });
}
