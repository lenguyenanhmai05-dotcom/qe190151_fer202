"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateRecipe, deleteRecipe } from "@/app/auth/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Edit, Tag, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { Recipe } from "@/types/recipe";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, AlertDialog } from "@/components/ui/modals";

export function DashboardRecipeCard({ recipe }: { recipe: Recipe }) {
  const router = useRouter();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteRecipe(recipe.id, recipe.image_url);
      setIsDeleteDialogOpen(false);
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const cookingTime = formData.get("cookingTime") as string;
    const dietaryTag = formData.get("dietaryTag") as string;

    try {
      await updateRecipe(recipe.id, name, cookingTime, dietaryTag, formData);
      setIsEditDialogOpen(false);
      router.refresh();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Card className="overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-primary/10 p-0 rounded-2xl bg-white shadow-sm ring-1 ring-border/50">
        <div className="aspect-square relative overflow-hidden bg-muted rounded-t-2xl">
          {recipe.image_url ? (
            <img
              src={recipe.image_url}
              alt={recipe.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground opacity-20">
              <ImageIcon className="h-10 w-10" />
            </div>
          )}
          
          {/* Action Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <Button 
              size="icon" 
              className="h-12 w-12 rounded-full bg-primary text-white shadow-xl hover:bg-primary/90 transition-transform active:scale-90"
              onClick={() => setIsEditDialogOpen(true)}
            >
              <Edit className="h-6 w-6" />
            </Button>
            <Button 
              size="icon" 
              variant="destructive"
              className="h-12 w-12 rounded-full text-white shadow-xl transition-transform active:scale-90"
              onClick={() => setIsDeleteDialogOpen(true)}
            >
              <Trash2 className="h-6 w-6" />
            </Button>
          </div>
        </div>
        
        <CardContent className="p-5 flex-grow space-y-3">
          <CardTitle className="text-lg font-bold truncate text-foreground/90">{recipe.name}</CardTitle>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center text-xs font-medium text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 mr-1.5 text-primary" />
              {recipe.cooking_time}
            </div>
            {recipe.dietary_tag && (
              <div className="flex items-center text-xs font-medium text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                <Tag className="w-3.5 h-3.5 mr-1.5" />
                {recipe.dietary_tag}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modernized Edit Dialog */}
      <Dialog 
        isOpen={isEditDialogOpen} 
        onClose={() => setIsEditDialogOpen(false)} 
        title="Update Recipe"
      >
        <form onSubmit={handleUpdate} className="space-y-6">
          <input type="hidden" name="oldImageUrl" value={recipe.image_url || ""} />
          
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Recipe Name</Label>
            <Input id="name" name="name" defaultValue={recipe.name} required className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cookingTime" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Cooking Time</Label>
              <Input id="cookingTime" name="cookingTime" defaultValue={recipe.cooking_time} required className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dietaryTag" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Dietary Tag</Label>
              <Input id="dietaryTag" name="dietaryTag" defaultValue={recipe.dietary_tag} className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Change Image (Optional)</Label>
            <Input id="image" name="image" type="file" accept="image/*" className="h-12 rounded-xl border-primary/10 file:bg-primary/10 file:text-primary file:border-0 file:rounded-md file:mr-4 file:px-3 file:py-1 cursor-pointer" />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 h-12 rounded-xl text-lg font-bold shadow-lg shadow-primary/20" disabled={loading}>
              {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Updating...</> : "Update Recipe"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => setIsEditDialogOpen(false)} className="h-12 rounded-xl px-6 font-medium hover:bg-primary/5">
              Cancel
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete your recipe and the associated image from our servers."
        confirmText={loading ? "Deleting..." : "Delete Recipe"}
      />
    </>
  );
}
