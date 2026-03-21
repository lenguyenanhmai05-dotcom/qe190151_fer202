"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, Upload } from "lucide-react";
import { useRouter } from "next/navigation";

export function AddRecipeForm() {
  const [name, setName] = useState("");
  const [cookingTime, setCookingTime] = useState("");
  const [dietaryTag, setDietaryTag] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !cookingTime || !image) {
      alert("Please fill in all required fields and select an image.");
      return;
    }

    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        alert("You must be logged in to add a recipe.");
        setLoading(false);
        return;
      }

      // 1. Upload image
      const fileExt = image.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("recipe-images")
        .upload(filePath, image);

      if (uploadError) throw uploadError;

      // 2. Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("recipe-images")
        .getPublicUrl(filePath);

      // 3. Insert recipe data
      const { error: insertError } = await supabase.from("recipes").insert({
        name,
        cooking_time: cookingTime,
        dietary_tag: dietaryTag,
        image_url: publicUrl,
        user_id: user.id,
      });

      if (insertError) throw insertError;

      // Reset form
      setName("");
      setCookingTime("");
      setDietaryTag("");
      setImage(null);
      setIsOpen(false);
      router.refresh();
      alert("Recipe added successfully!");
    } catch (error: any) {
      alert(error.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <Button 
        onClick={() => setIsOpen(true)} 
        className="mb-8 rounded-full px-6 py-6 h-auto text-lg shadow-lg hover:shadow-primary/20 transition-all"
      >
        <Plus className="mr-2 h-5 w-5" /> Add New Recipe
      </Button>
    );
  }

  return (
    <Card className="mb-12 border-primary/20 bg-primary/5 backdrop-blur-sm max-w-2xl mx-auto overflow-hidden animate-in fade-in slide-in-from-top-4 duration-500">
      <CardHeader className="bg-primary text-primary-foreground p-6">
        <CardTitle className="text-2xl font-bold flex items-center">
          <Upload className="mr-3 h-6 w-6" /> Share Your Recipe
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <form onSubmit={handleUpload} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recipe Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Delicious Pasta"
                required
                className="bg-background border-primary/10 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Cooking Time *</Label>
              <Input
                id="time"
                value={cookingTime}
                onChange={(e) => setCookingTime(e.target.value)}
                placeholder="30 mins"
                required
                className="bg-background border-primary/10 focus-visible:ring-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="tag" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Dietary Tag (Optional)</Label>
              <Input
                id="tag"
                value={dietaryTag}
                onChange={(e) => setDietaryTag(e.target.value)}
                placeholder="Vegan, Dessert, etc."
                className="bg-background border-primary/10 focus-visible:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recipe Image *</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] || null)}
                required
                className="bg-background border-primary/10 file:bg-primary/10 file:text-primary file:border-0 file:rounded-md file:mr-4 cursor-pointer"
              />
            </div>
          </div>
          <div className="flex gap-4 pt-4">
            <Button 
              type="submit" 
              disabled={loading} 
              className="flex-1 rounded-xl h-12 text-lg font-bold shadow-md hover:shadow-primary/30"
            >
              {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Saving...</> : "Add Recipe"}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              className="rounded-xl h-12 px-6 border-primary/20 hover:bg-primary/5"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
