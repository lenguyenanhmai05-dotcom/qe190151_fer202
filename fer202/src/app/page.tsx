import { createClient } from "@/utils/supabase/server";
import { RecipeList } from "@/components/RecipeList";
import { AddRecipeForm } from "@/components/AddRecipeForm";
import { ChefHat, ListRestart, UtensilsCrossed } from "lucide-react";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export default async function Home() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-background font-sans overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 size-[600px] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 size-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <main className="container mx-auto px-4 py-16 sm:px-8 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20 mb-4 animate-in fade-in zoom-in duration-700">
            <UtensilsCrossed className="mr-2 h-4 w-4" />
            <span>Discover Tasty Adventures</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-7xl lg:text-8xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Your Favorite <span className="text-primary italic relative">
              Recipes
              <span className="absolute bottom-0 left-0 w-full h-2 bg-primary/20 -rotate-2 -z-10" />
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Explore a collection of delicious recipes shared by our amazing community. 
            From quick snacks to gourmet dinners, find your next favorite meal here.
          </p>
        </div>

        {/* Recipe Management Actions */}
        <div className="flex flex-col items-center mb-20 overflow-x-hidden">
          {user ? (
            <div className="relative group overflow-x-hidden">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <a 
                href="/dashboard" 
                className="relative flex items-center bg-white dark:bg-black px-8 py-4 rounded-xl font-bold text-lg border border-primary/20 shadow-xl hover:shadow-primary/20 transition-all hover:scale-[1.02]"
              >
                <ChefHat className="mr-3 h-6 w-6 text-primary" />
                Go to Dashboard to manage your recipes
              </a>
            </div>
          ) : (
            <div className="bg-muted/40 backdrop-blur-md border border-primary/10 p-8 rounded-3xl text-center shadow-xl max-w-lg mb-12">
              <h2 className="text-2xl font-bold mb-3 flex items-center justify-center">
                <ChefHat className="mr-2 text-primary h-6 w-6" /> Join our Kitchen
              </h2>
              <p className="text-muted-foreground mb-6">
                Sign in to share your own recipes and build your personal collection of favorites.
              </p>
              <div className="flex gap-4 justify-center">
                <a href="/login" className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/30 transition-all">
                  Get Started
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Recipe List Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-primary/10 pb-6 mb-8">
            <h2 className="text-3xl font-bold tracking-tight flex items-center">
              <ListRestart className="mr-3 text-primary h-7 w-7" /> Browse Recipes
            </h2>
            <div className="text-sm font-medium text-muted-foreground">
              Total recipes shared by the community
            </div>
          </div>
          
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
              <p className="text-muted-foreground font-medium animate-pulse">Loading recipes for you...</p>
            </div>
          }>
            <RecipeList />
          </Suspense>
        </section>
      </main>

      <footer className="mt-auto py-12 border-t border-primary/5 bg-muted/20">
        <div className="container mx-auto px-4 text-center space-y-2">
          <p className="text-sm text-foreground/50 font-medium">
            Built with ❤️ for Recipe Lovers &bull; &copy; 2026 Jelly Kitchen.
          </p>
          <p className="text-xs text-foreground/30">
            Powered by Next.js & Supabase &bull; Shadcn & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
