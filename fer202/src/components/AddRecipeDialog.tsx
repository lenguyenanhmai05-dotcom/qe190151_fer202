"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Dialog } from "@/components/ui/modals";
import { useRouter } from "next/navigation";
import { AddRecipeForm } from "./AddRecipeForm";

export function AddRecipeDialog() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button 
        onClick={() => setIsOpen(true)}
        className="group relative overflow-hidden rounded-full bg-primary px-8 py-6 text-lg font-black shadow-2xl transition-all hover:scale-[1.05] hover:shadow-primary/40 active:scale-95"
      >
        <div className="relative flex items-center gap-3">
          <PlusCircle className="h-6 w-6 transition-transform group-hover:rotate-90 duration-500" />
          <span>Add New Recipe</span>
        </div>
      </Button>

      <Dialog 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        title="Share Your Recipe"
      >
        <div className="mt-2">
          {/* We pass a custom onSuccess to close the dialog */}
          <AddRecipeForm 
            onSuccess={() => {
              setIsOpen(false);
              router.refresh();
            }} 
            onCancel={() => setIsOpen(false)} 
          />
        </div>
      </Dialog>
    </>
  );
}
