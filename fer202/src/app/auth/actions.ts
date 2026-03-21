"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect("/error");
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const fullName = formData.get("fullName") as string;
  const phone = formData.get("phone") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback`,
      data: {
        full_name: fullName,
        phone: phone,
      },
    },
  });

  if (error) {
    redirect("/error");
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Error signing out:", error.message);
  }

  revalidatePath("/", "layout");
  redirect("/");
}

export async function deleteRecipe(recipeId: string, imageUrl?: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    console.error("Delete failed: No user found");
    throw new Error("Unauthorized");
  }

  console.log("Deleting recipe:", recipeId, "for user:", user.id);

  // 1. Delete record
  const { error: deleteError, count } = await supabase
    .from("recipes")
    .delete({ count: "exact" })
    .eq("id", recipeId);

  if (deleteError) {
    console.error("Supabase delete error:", deleteError);
    throw deleteError;
  }

  if (count === 0) {
    throw new Error("Permission denied: You do not have permission to delete this recipe or it does not exist.");
  }

  console.log("Deleted count:", count);

  // 2. Delete image from storage if exists
  if (imageUrl) {
    const path = imageUrl.split("/").slice(-2).join("/"); // Get 'userid/filename'
    await supabase.storage.from("recipe-images").remove([path]);
  }

  revalidatePath("/", "layout");
  revalidatePath("/dashboard", "page");
}

export async function updateRecipe(
  recipeId: string, 
  name: string, 
  cookingTime: string, 
  dietaryTag: string, 
  formData: FormData
) {
  const supabase = await createClient();
  const newImage = formData.get("image") as File | null;
  const oldImageUrl = formData.get("oldImageUrl") as string;

  let publicUrl = oldImageUrl;

  // 1. If new image is uploaded
  if (newImage && newImage.size > 0) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Unauthorized");

    const fileExt = newImage.name.split(".").pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("recipe-images")
      .upload(filePath, newImage);

    if (uploadError) throw uploadError;

    const { data: { publicUrl: newPublicUrl } } = supabase.storage
      .from("recipe-images")
      .getPublicUrl(filePath);

    publicUrl = newPublicUrl;

    if (oldImageUrl) {
      const oldPath = oldImageUrl.split("/").slice(-2).join("/");
      await supabase.storage.from("recipe-images").remove([oldPath]);
    }
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    console.error("Update failed: No user found");
    throw new Error("Unauthorized");
  }

  console.log("Updating recipe:", recipeId, "for user:", user.id);
  console.log("Values:", { name, cookingTime, dietaryTag });

  const { data, error } = await supabase
    .from("recipes")
    .update({
      name,
      cooking_time: cookingTime,
      dietary_tag: dietaryTag,
      image_url: publicUrl,
    })
    .eq("id", recipeId)
    .select();

  if (error) {
    console.error("Supabase update error:", error);
    throw error;
  }

  if (!data || data.length === 0) {
    throw new Error("Permission denied: You do not have permission to update this recipe or it does not exist.");
  }

  console.log("Updated data:", data);

  revalidatePath("/", "layout");
  revalidatePath("/dashboard", "page");

  return { success: true, data };
}

export async function addRecipe(recipeData: {
  name: string;
  cooking_time: string;
  dietary_tag?: string;
  image_url?: string;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error("You must be logged in to add a recipe");
  }

  const recipe = {
    ...recipeData,
    user_id: user.id,
  };

  const { error } = await supabase.from("recipes").insert(recipe);

  if (error) {
    console.error("Supabase insert error:", error);
    throw error;
  }

  revalidatePath("/", "layout");
  revalidatePath("/dashboard", "page");
}
