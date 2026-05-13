"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormRenderer } from "@/components/renderer/FormRenderer";
import { api } from "@/lib/api";
import { FormTemplate, Document as FormDocument } from "@/types/form";
import Link from "next/link";
import { toast } from "sonner";

export default function DocumentPage() {
  const { id } = useParams();
  const router = useRouter();

  const [document, setDocument] = useState<FormDocument | null>(null);
  const [template, setTemplate] = useState<FormTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch the document first
        const docRes = await api.get(`/api/documents/${id}`);
        const doc = docRes.data;
        setDocument(doc);

        // Then fetch the associated template
        const templateRes = await api.get(`/api/templates/${doc.template_id}`);
        // Ensure template structure is correctly parsed if it's a string
        const tmplData = templateRes.data;
        if (typeof tmplData.structure === "string") {
          tmplData.structure = JSON.parse(tmplData.structure);
        }
        setTemplate(tmplData);
      } catch (err) {
        console.error("Failed to fetch document or template", err);
        toast.error("Document or template not found");
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      await api.put(`/api/documents/${id}`, {
        content: data,
      });
      toast.success("Document updated successfully!");
      router.push("/dashboard");
    } catch (err) {
      console.error("Failed to update document", err);
      toast.error("Failed to update document");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading document...</div>;
  if (!document || !template) return <div className="p-12 text-center">Document or template not found</div>;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
       <nav className="border-b bg-white mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" disabled={submitting}>
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <span className="font-medium text-muted-foreground">Viewing / Editing Document</span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FormRenderer 
          template={template} 
          onSubmit={handleSubmit} 
          isSubmitting={submitting}
          initialData={document.content}
          submitText="Update Document"
        />
      </main>
    </div>
  );
}
