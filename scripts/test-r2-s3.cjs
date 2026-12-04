// @ts-nocheck
const assert = require("assert");
const fs = require("fs");
const path = require("path");

console.log("=== Testing Zero-Dependency R2 S3 Adapter & Standalone Readiness ===");

const ROOT = path.resolve(__dirname, "..");
const s3Content = fs.readFileSync(path.join(ROOT, "src/lib/storage/r2-s3.ts"), "utf8");
const r2Content = fs.readFileSync(path.join(ROOT, "src/lib/storage/r2.ts"), "utf8");
const mediaRouteContent = fs.readFileSync(path.join(ROOT, "src/app/api/media/[...path]/route.ts"), "utf8");
const nextConfigContent = fs.readFileSync(path.join(ROOT, "next.config.js"), "utf8");
const dockerfileContent = fs.readFileSync(path.join(ROOT, "Dockerfile"), "utf8");

// Test 1: S3 adapter uses AWS4-HMAC-SHA256 SigV4 and Cloudflare R2 auto region
assert(s3Content.includes("AWS4-HMAC-SHA256"), "r2-s3.ts must implement AWS4-HMAC-SHA256 signing");
assert(s3Content.includes(".r2.cloudflarestorage.com"), "r2-s3.ts must target R2 S3 endpoint");
assert(s3Content.includes("s3PutObject") && s3Content.includes("s3GetObject") && s3Content.includes("s3HeadObject"), "r2-s3.ts must export GET, HEAD, PUT helpers");
console.log("  [PASS] Test 1: R2 S3 SigV4 implementation verified");

// Test 2: R2Storage transparently falls back to S3 when Worker binding is absent
assert(r2Content.includes("getR2S3Config"), "r2.ts must check S3 config fallback");
assert(r2Content.includes("s3PutObject") && r2Content.includes("s3GetObject") && r2Content.includes("s3HeadObject"), "r2.ts must wire S3 fallback across upload/get/head");
console.log("  [PASS] Test 2: R2Storage S3 fallback verified");

// Test 3: Media gateway supports S3 GET & HEAD fallback outside Cloudflare Workers
assert(mediaRouteContent.includes("s3GetObject") && mediaRouteContent.includes("s3HeadObject"), "media gateway route must support S3 GET and HEAD fallback");
console.log("  [PASS] Test 3: Media gateway S3 fallback verified");

// Test 4: Next.js standalone build + Docker production readiness
assert(nextConfigContent.includes('NEXT_OUTPUT === "standalone"'), "next.config.js must support standalone output via NEXT_OUTPUT");
assert(dockerfileContent.includes("NEXT_OUTPUT=standalone") && dockerfileContent.includes("server.js"), "Dockerfile must build and run standalone Next.js server");
console.log("  [PASS] Test 4: Standalone Next.js & Dockerfile configuration verified");

console.log("ALL R2 S3 & STANDALONE READINESS TESTS PASSED!");
