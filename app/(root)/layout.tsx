import { ReactNode, Suspense } from "react";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/actions/auth.action";
import Navbar from "@/components/Navbar";

export default async function Layout({
  children,
}: {
  children: ReactNode;
}) {
  const authenticated = await isAuthenticated();
  if (!authenticated) redirect("/sign-in");

  return (
    <div className="root-layout">

      {/* FIX: Render Navbar ONLY on client */}
      <Suspense fallback={<div />}>
        <Navbar />
      </Suspense>

      {children}
    </div>
  );
}
