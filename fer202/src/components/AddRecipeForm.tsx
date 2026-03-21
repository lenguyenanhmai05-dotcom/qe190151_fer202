"use client";

import { useState } from "react";
import { addRecipe } from "@/app/auth/actions";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, Loader2 } from "lucide-react";

export function AddRecipeForm({ 
  onSuccess, 
  onCancel 
}: { 
  onSuccess?: () => void; 
  onCancel?: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const cookingTime = formData.get("cookingTime") as string;
    const dietaryTag = formData.get("dietaryTag") as string;
    const imageFile = formData.get("image") as File;

    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) throw new Error("You must be logged in to add a recipe");

      let publicUrl = "";

      if (imageFile && imageFile.size > 0) {
        const fileExt = imageFile.name.split(".").pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("recipe-images")
          .upload(filePath, imageFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl: url } } = supabase.storage
          .from("recipe-images")
          .getPublicUrl(filePath);
        
        publicUrl = url;
      }

      await addRecipe({
        name,
        cooking_time: cookingTime,
        dietary_tag: dietaryTag,
        image_url: publicUrl,
        user_id: user.id,
      });

      // Clear form
      (e.target as HTMLFormElement).reset();
      setImage(null);
      if (onSuccess) onSuccess();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Recipe Name *</Label>
            <Input id="name" name="name" placeholder="Delicious Pasta" required className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cookingTime" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Cooking Time *</Label>
            <Input id="cookingTime" name="cookingTime" placeholder="30 mins" required className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietaryTag" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Dietary Tag (Optional)</Label>
            <Input id="dietaryTag" name="dietaryTag" placeholder="Vegan, Dessert, etc." className="h-12 rounded-xl border-primary/10 focus-visible:ring-primary shadow-sm" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image" className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Recipe Image *</Label>
            <Input id="image" name="image" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} required className="h-12 rounded-xl border-primary/10 file:bg-primary/10 file:text-primary file:border-0 file:rounded-md file:mr-4 file:px-3 file:py-1 cursor-pointer" />
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" disabled={loading} className="flex-1 h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20 transition-all hover:scale-[1.01]">
            {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Adding...</> : "Add Recipe"}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel} className="h-12 px-8 rounded-xl border-primary/10 font-medium hover:bg-primary/5">
              Cancel
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
