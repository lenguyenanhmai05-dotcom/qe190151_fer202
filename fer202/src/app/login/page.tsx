import { login } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8 md:p-12">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-primary/10">
        {/* Left Side: Login Form */}
        <div className="flex w-full flex-col justify-center p-8 sm:p-12 md:w-[45%] lg:p-16">
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-primary">Welcome back</h1>
              <p className="text-sm text-black/80">
                Please enter your details to sign in to your account.
              </p>
            </div>

            <form action={login} className="space-y-6">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-black">Email address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  required
                  className="h-11 rounded-xl border-border bg-background/20 focus:bg-white focus:ring-primary text-foreground placeholder:text-black/40"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-black">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  className="h-11 rounded-xl border-border bg-background/20 focus:bg-white focus:ring-primary text-foreground placeholder:text-black/40"
                />
              </div>

              <Button type="submit" className="h-12 w-full rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all hover:bg-accent hover:shadow-xl active:scale-[0.98]">
                Sign in
              </Button>
            </form>

            <p className="text-center text-sm text-black">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-bold text-primary hover:text-accent hover:underline decoration-2 underline-offset-4">
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="relative hidden w-[55%] md:block">
          <Image
            src="https://i.pinimg.com/1200x/67/a1/dd/67a1dd9c1da16ad0ade41a022cf9b242.jpg"
            alt="Login illustration"
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
