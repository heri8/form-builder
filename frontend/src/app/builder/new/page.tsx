"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormBuilder } from "@/components/builder/FormBuilder";
import { api } from "@/lib/api";
import { FormElement } from "@/types/form";
import Link from "next/link";
import { toast } from "sonner";

export default function NewTemplatePage() {
  const [title, setTitle] = useState("Untitled Form");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSave = async (structure: FormElement[]) => {
    if (!title.trim()) {
      toast.error("Please enter a title for the form");
      return;
    }

    setLoading(true);
    try {
      await api.post("/api/templates", {
        title,
        structure,
      });
      toast.success("Template saved successfully");
      router.push("/dashboard");
    } catch (err) {
      console.error("Failed to save template", err);
      toast.error("Failed to save template");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="border-b bg-white mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <div className="space-y-1">
               <Label className="text-xs text-muted-foreground">Form Title</Label>
               <Input 
                 value={title} 
                 onChange={(e) => setTitle(e.target.value)}
                 className="h-8 font-bold text-lg border-none focus-visible:ring-0 p-0"
               />
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
             Drafting...
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FormBuilder onSave={handleSave} />
      </main>
    </div>
  );
}
