import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { UploadedAsset } from "../types";

export interface StorageProvider {
  readonly name: "local" | "s3" | "cloudinary";
  saveFile(input: {
    buffer: Buffer;
    originalName: string;
    mimeType: string;
  }): Promise<UploadedAsset>;
}

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
]);

function getExtensionFromMime(mimeType: string, originalName: string): string {
  if (mimeType === "image/png") return ".png";
  if (mimeType === "image/webp") return ".webp";
  if (mimeType === "image/heic") return ".heic";
  const ext = path.extname(originalName).toLowerCase();
  if (ext === ".png" || ext === ".webp" || ext === ".jpeg" || ext === ".jpg") {
    return ext;
  }
  return ".jpg";
}

export function getLocalUploadDirectory(): string {
  const configured = process.env.UPLOAD_LOCAL_DIR || "./storage/uploads";
  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

class LocalStorageProvider implements StorageProvider {
  readonly name = "local" as const;

  async saveFile(input: {
    buffer: Buffer;
    originalName: string;
    mimeType: string;
  }): Promise<UploadedAsset> {
    const dir = getLocalUploadDirectory();
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const id = crypto.randomUUID();
    const ext = getExtensionFromMime(input.mimeType, input.originalName);
    const safeFileName = `${id}${ext}`;
    const fullPath = path.join(dir, safeFileName);

    fs.writeFileSync(fullPath, input.buffer);

    return {
      id,
      fileName: safeFileName,
      originalName: path.basename(input.originalName).slice(0, 120),
      mimeType: input.mimeType,
      sizeBytes: input.buffer.byteLength,
      url: `/api/uploads/${safeFileName}`,
      provider: "local",
    };
  }
}

class CloudStorageStubProvider implements StorageProvider {
  readonly name: "s3" | "cloudinary";

  constructor(provider: "s3" | "cloudinary") {
    this.name = provider;
  }

  async saveFile(): Promise<UploadedAsset> {
    throw new Error(
      `Cloud upload provider "${this.name}" is configured in UPLOAD_STORAGE_PROVIDER, but cloud credentials and SDK integration are not yet connected. Set UPLOAD_STORAGE_PROVIDER=local or configure cloud credentials.`
    );
  }
}

export function getStorageProvider(): StorageProvider {
  const configured = (process.env.UPLOAD_STORAGE_PROVIDER || "local").toLowerCase();
  if (configured === "s3") return new CloudStorageStubProvider("s3");
  if (configured === "cloudinary") return new CloudStorageStubProvider("cloudinary");
  return new LocalStorageProvider();
}

export function validateUploadFile(file: File): { ok: true } | { ok: false; error: string } {
  const maxMb = Number(process.env.UPLOAD_MAX_FILE_SIZE_MB || "5");
  const maxBytes = maxMb * 1024 * 1024;

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return {
      ok: false,
      error: "Please upload JPG, PNG, or WEBP image files only.",
    };
  }
  if (file.size <= 0 || file.size > maxBytes) {
    return {
      ok: false,
      error: `Each image must be under ${maxMb} MB.`,
    };
  }
  return { ok: true };
}
