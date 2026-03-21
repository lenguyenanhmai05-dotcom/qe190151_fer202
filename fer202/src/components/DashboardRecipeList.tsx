import { createClient } from "@/utils/supabase/server";
import { DashboardRecipeCard } from "./DashboardRecipeCard";
import { Recipe } from "@/types/recipe";

export async function DashboardRecipeList() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  const { data: recipes, error } = await supabase
    .from("recipes")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching recipes:", error);
    return <div className="text-center py-10 text-destructive">Failed to load your recipes.</div>;
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center py-16 bg-muted/20 rounded-3xl border-2 border-dashed border-muted/50">
        <p className="text-muted-foreground">You haven&apos;t added any recipes yet.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {recipes.map((recipe: Recipe) => (
        <DashboardRecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
