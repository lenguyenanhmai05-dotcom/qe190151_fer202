import { createClient } from "@/utils/supabase/server";
import { RecipeCard } from "./RecipeCard";
import { Recipe } from "@/types/recipe";

export async function RecipeList() {
  const supabase = await createClient();
  
  const { data: recipes, error } = await supabase
    .from("recipes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching recipes:", error);
    return <div className="text-center py-10 text-destructive">Failed to load recipes.</div>;
  }

  if (!recipes || recipes.length === 0) {
    return (
      <div className="text-center py-20 bg-muted/30 rounded-3xl border-2 border-dashed border-muted">
        <p className="text-xl text-muted-foreground">No recipes found. Be the first to add one!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recipes.map((recipe: Recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
