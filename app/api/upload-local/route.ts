import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as File | null;
  const userId = form.get("userId") as string | null;

  if (!file || !userId) {
    return NextResponse.json({
      success: false,
      error: "File or userId missing",
    });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, `${userId}.jpg`);
  fs.writeFileSync(filePath, buffer);

  return NextResponse.json({
    success: true,
    url: `/uploads/${userId}.jpg`,
  });
}
