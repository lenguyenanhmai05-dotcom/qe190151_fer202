"use client";

import { logout } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User } from "@supabase/supabase-js";
import Image from "next/image";

export default function Header({ user }: { user: User | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-8 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="relative size-10 flex items-center justify-center">
            <Image 
              src="/mascot.png"
              alt="Jelly Fox mascot"
              width={40}
              height={40}
              className="object-contain"
              priority
              unoptimized
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary">Jelly</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link 
            href="/" 
            className={`text-sm font-medium transition-colors hover:text-primary ${pathname === "/" ? "text-primary" : "text-muted-foreground"}`}
          >
            Browse
          </Link>
          {user && (
            <Link 
              href="/dashboard" 
              className={`text-sm font-medium transition-colors hover:text-primary ${pathname === "/dashboard" ? "text-primary" : "text-muted-foreground"}`}
            >
              Dashboard
            </Link>
          )}
        </nav>

        <nav className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="hidden text-sm font-medium text-foreground/70 sm:inline-block">
                Hi, <span className="text-black font-semibold">{user.user_metadata?.full_name || user.email?.split("@")[0]}</span>
              </span>
              <form action={logout}>
                <Button variant="outline" size="sm" type="submit" className="border-primary text-primary hover:bg-primary/10 rounded-full px-5">
                  Logout
                </Button>
              </form>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button 
                  variant={pathname === "/login" ? "default" : "ghost"} 
                  size="sm" 
                  className={`rounded-full px-5 transition-all ${
                    pathname === "/login" 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                      : "text-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  Sign in
                </Button>
              </Link>
              <Link href="/signup">
                <Button 
                  variant={pathname === "/signup" ? "default" : "outline"} 
                  size="sm" 
                  className={`rounded-full px-5 transition-all ${
                    pathname === "/signup" 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                      : "border-primary text-primary hover:bg-primary/10"
                  }`}
                >
                  Sign up
                </Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
