"use server";

import { db } from "@/firebase/admin";

export async function updateProfilePicture(userId: string, imageUrl: string) {
  try {
    await db.collection("users").doc(userId).update({
      photoURL: imageUrl,
    });

    return { success: true };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { success: false, error: String(error) };
  }
}
