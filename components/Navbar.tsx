"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useTheme } from "next-themes";
import { Sun, Moon, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/client";

export default function Navbar() {
  const { user } = useCurrentUser();
  const { theme, setTheme } = useTheme();

  // prevent hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  async function handleLogout() {
    await signOut(auth);
  }

  return (
    <nav className="flex items-center justify-between py-4 px-6">
      {/* Logo */}
      <Link href="/" className="text-xl font-bold flex items-center gap-2">
        <span className="text-primary-200">💬</span> PrepWise
      </Link>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-full border hover:bg-accent transition"
        >
          {mounted && (theme === "dark" ? <Sun size={20} /> : <Moon size={20} />)}
        </button>

        {/* Profile Menu */}
        {mounted && user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Image
                src={`/uploads/${user.uid}.jpg` || "/default-avatar.png"}

                width={40}
                height={40}
                alt="User"
                className="rounded-full border cursor-pointer"
              />
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56 bg-background shadow-lg">
              <div className="px-3 py-2">
                <p className="font-semibold">{user.displayName || "User"}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>

              <DropdownMenuSeparator />

              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center gap-2">
                  <User size={16} />
                  Profile
                </Link>
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                className="text-red-500 flex items-center gap-2 cursor-pointer"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link href="/sign-in" className="btn-primary px-4 py-2 rounded-full">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
}
