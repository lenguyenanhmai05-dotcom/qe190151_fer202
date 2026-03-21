import { createClient } from "@/utils/supabase/server";
import { AddRecipeForm } from "@/components/AddRecipeForm";
import { DashboardRecipeList } from "@/components/DashboardRecipeList";
import { LayoutDashboard, PlusCircle } from "lucide-react";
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar / Add Form */}
          <div className="lg:col-span-4 space-y-8 overflow-x-hidden">
            <div className="sticky top-24">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <PlusCircle className="mr-2 text-primary h-6 w-6" /> Add New Recipe
              </h2>
              <AddRecipeForm />
            </div>
          </div>

          {/* Main Content / Recipe List */}
          <div className="lg:col-span-8 overflow-x-hidden">
            <h2 className="text-2xl font-bold mb-6">Your Recipes</h2>
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-muted/30">
                <Loader2 className="h-10 w-10 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading your recipes...</p>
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
