import { NextRequest, NextResponse } from "next/server";
import { getStorageProvider, validateUploadFile } from "@/lib/storage/uploadService";
import type { UploadedAsset } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const entries = formData.getAll("files");
    const files = entries.filter((entry): entry is File => entry instanceof File);

    if (files.length === 0) {
      return NextResponse.json(
        { error: "No image files were provided." },
        { status: 400 }
      );
    }

    if (files.length > 12) {
      return NextResponse.json(
        { error: "Please upload up to 12 images per batch." },
        { status: 400 }
      );
    }

    const provider = getStorageProvider();
    const uploaded: UploadedAsset[] = [];

    for (const file of files) {
      const validation = validateUploadFile(file);
      if (!validation.ok) {
        return NextResponse.json({ error: validation.error }, { status: 400 });
      }
      const arrayBuffer = await file.arrayBuffer();
      const asset = await provider.saveFile({
        buffer: Buffer.from(arrayBuffer),
        originalName: file.name || "memory-photo.jpg",
        mimeType: file.type,
      });
      uploaded.push(asset);
    }

    return NextResponse.json({ files: uploaded, provider: provider.name }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}
