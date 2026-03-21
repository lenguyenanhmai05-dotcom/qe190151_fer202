import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Tag } from "lucide-react";
import { Recipe } from "@/types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-primary/10 p-0 rounded-2xl">
      <div className="aspect-square relative overflow-hidden bg-muted rounded-t-2xl">
        {recipe.image_url ? (
          <img
            src={recipe.image_url}
            alt={recipe.name}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            No image
          </div>
        )}
      </div>
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-xl font-bold line-clamp-1">{recipe.name}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 flex-grow space-y-3">
        <div className="flex items-center text-sm text-foreground/70">
          <Clock className="w-4 h-4 mr-2 text-primary" />
          <span>{recipe.cooking_time}</span>
        </div>
        {recipe.dietary_tag && (
          <div className="flex items-center">
            <Tag className="w-4 h-4 mr-2 text-primary" />
            <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20">
              {recipe.dietary_tag}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
