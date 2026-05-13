"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FormBuilder } from "@/components/builder/FormBuilder";
import { api } from "@/lib/api";
import { FormElement, FormTemplate } from "@/types/form";
import Link from "next/link";
import { toast } from "sonner";

export default function EditTemplatePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [title, setTitle] = useState("Untitled Form");
  const [template, setTemplate] = useState<FormTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        const res = await api.get(`/api/templates/${id}`);
        setTemplate(res.data);
        setTitle(res.data.title);
      } catch (err) {
        console.error("Failed to fetch template", err);
        toast.error("Template not found");
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTemplate();
    }
  }, [id, router]);

  const handleSave = async (structure: FormElement[]) => {
    if (!title.trim()) {
      toast.error("Please enter a title for the form");
      return;
    }

    setSaving(true);
    try {
      await api.put(`/api/templates/${id}`, {
        title,
        structure,
      });
      toast.success("Template updated successfully");
      router.push("/dashboard");
    } catch (err) {
      console.error("Failed to update template", err);
      toast.error("Failed to update template");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p>Loading template...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <div className="border-b bg-white mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" disabled={saving}>
                <ArrowLeft size={20} />
              </Button>
            </Link>
            <div className="space-y-1">
               <Label className="text-xs text-muted-foreground">Form Title</Label>
               <Input 
                 value={title} 
                 onChange={(e) => setTitle(e.target.value)}
                 className="h-8 font-bold text-lg border-none focus-visible:ring-0 p-0"
                 disabled={saving}
               />
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
             {saving ? "Saving..." : "Editing..."}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {template && (
          <FormBuilder 
            initialStructure={typeof template.structure === "string" ? JSON.parse(template.structure) : template.structure} 
            onSave={handleSave} 
          />
        )}
      </main>
    </div>
  );
}
