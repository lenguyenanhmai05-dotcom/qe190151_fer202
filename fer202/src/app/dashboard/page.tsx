import { createClient } from "@/utils/supabase/server";
import { AddRecipeForm } from "@/components/AddRecipeForm";
import { AddRecipeDialog } from "@/components/AddRecipeDialog";
import { DashboardRecipeList } from "@/components/DashboardRecipeList";
import { LayoutDashboard } from "lucide-react";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null; // Handled by middleware but good to have

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary/5 border-b border-primary/10">
        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-x-hidden">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight flex items-center mb-2">
                <LayoutDashboard className="mr-3 text-primary h-8 w-8" /> 
                My Recipe Dashboard
              </h1>
              <p className="text-muted-foreground text-lg">
                Manage your personal collection of favorite recipes.
              </p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm self-start px-5 py-3 rounded-2xl border border-primary/10 shadow-sm">
              <span className="text-sm font-medium text-muted-foreground block mb-0.5 uppercase tracking-wider">Logged in as</span>
              <span className="font-bold text-primary">{user.email}</span>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex flex-col space-y-12">
          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-primary/10">
            <h2 className="text-3xl font-black text-foreground/90 flex items-center">
              Your Recipes Collection
            </h2>
            <AddRecipeDialog />
          </div>

          {/* Main Content / Recipe List */}
          <div className="overflow-x-hidden">
            <Suspense fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-square rounded-3xl bg-muted animate-pulse" />
                ))}
              </div>
            }>
              <DashboardRecipeList />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
