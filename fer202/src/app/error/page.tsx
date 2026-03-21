import { buttonVariants } from "@/components/ui/button-variants";
import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Oops! Something went wrong</h1>
        <p className="text-lg text-gray-600">
          We encountered an error during the authentication process.
        </p>
        <Link href="/login" className={buttonVariants({ variant: "default" })}>
          Back to Login
        </Link>
      </div>
    </div>
  );
}
