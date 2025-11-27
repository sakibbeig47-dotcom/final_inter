"use client";

import { useState } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";

export default function ProfileImageUpload() {
  const { user } = useCurrentUser();
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    setPreview(URL.createObjectURL(file));

    const form = new FormData();
    form.append("file", file);
    form.append("userId", user.uid);

    const res = await fetch("/api/upload-local", {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    console.log("UPLOAD RESPONSE:", data);

    setUploading(false);
    if (data.success) window.location.reload();
  }

  const photo = preview || `/uploads/${user?.uid}.jpg` || "/default-avatar.png";

  return (
    <div className="flex flex-col items-center gap-4">
      <img
        src={photo}
        className="w-24 h-24 rounded-full border object-cover"
      />

      <label className="btn-primary cursor-pointer">
        {uploading ? "Uploading..." : "Upload Profile Picture"}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </label>
    </div>
  );
}
