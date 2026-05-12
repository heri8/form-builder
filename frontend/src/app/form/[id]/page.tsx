"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormRenderer } from "@/components/renderer/FormRenderer";
import { api } from "@/lib/api";
import { FormTemplate } from "@/types/form";
import Link from "next/link";
import { toast } from "sonner";

export default function FormPage() {
  const [template, setTemplate] = useState<FormTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { id } = useParams();
  const router = useRouter();

  useEffect(() => {
    const fetchTemplate = async () => {
      try {
        const res = await api.get(`/api/templates/${id}`);
        setTemplate(res.data);
      } catch (err) {
        console.error("Failed to fetch template", err);
        toast.error("Template not found");
      } finally {
        setLoading(false);
      }
    };
    fetchTemplate();
  }, [id]);

  const handleSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      await api.post("/api/documents", {
        template_id: id,
        content: data,
      });
      toast.success("Document submitted successfully!");
      router.push("/dashboard");
    } catch (err) {
      console.error("Failed to submit document", err);
      toast.error("Failed to submit document");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading template...</div>;
  if (!template) return <div className="p-12 text-center">Template not found</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
       <nav className="border-b bg-white mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <span className="font-medium text-muted-foreground">Filling Form</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FormRenderer 
          template={template} 
          onSubmit={handleSubmit} 
          isSubmitting={submitting}
        />
      </main>
    </div>
  );
}
