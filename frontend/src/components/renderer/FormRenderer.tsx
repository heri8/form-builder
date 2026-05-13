"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { FormElement, FormTemplate } from "@/types/form";

interface FormRendererProps {
  template: FormTemplate;
  onSubmit: (data: any) => void;
  isSubmitting?: boolean;
  initialData?: Record<string, any>;
  submitText?: string;
}

export function FormRenderer({ template, onSubmit, isSubmitting, initialData, submitText = "Submit Form" }: FormRendererProps) {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: initialData || {}
  });

  const renderElement = (element: FormElement) => {
    switch (element.type) {
      case "heading":
        return <h2 className="text-2xl font-bold tracking-tight">{element.content}</h2>;
      
      case "paragraph":
        return <p className="text-muted-foreground">{element.content}</p>;
      
      case "separator":
        return <Separator className="my-6" />;
      
      case "input_text":
        return (
          <div className="space-y-2">
            <Label>{element.label} {element.required && <span className="text-destructive">*</span>}</Label>
            <Input 
              {...register(element.id, { required: element.required })} 
              placeholder={element.label}
            />
            {errors[element.id] && <p className="text-xs text-destructive">This field is required</p>}
          </div>
        );

      case "input_number":
        return (
          <div className="space-y-2">
            <Label>{element.label} {element.required && <span className="text-destructive">*</span>}</Label>
            <Input 
              type="number"
              {...register(element.id, { required: element.required, valueAsNumber: true })} 
              placeholder={element.label}
            />
          </div>
        );

      case "input_date":
        return (
          <div className="space-y-2">
            <Label>{element.label} {element.required && <span className="text-destructive">*</span>}</Label>
            <Input 
              type="date"
              {...register(element.id, { required: element.required })} 
            />
          </div>
        );

      case "input_textarea":
        return (
          <div className="space-y-2">
            <Label>{element.label} {element.required && <span className="text-destructive">*</span>}</Label>
            <Textarea 
              {...register(element.id, { required: element.required })} 
              placeholder={element.label}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto p-6 border rounded-xl shadow-sm bg-card">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-extrabold">{template.title}</h1>
        <Separator />
      </div>

      <div className="space-y-8">
        {Array.isArray(template.structure) ? (
          template.structure.map((element) => (
            <div key={element.id}>
              {renderElement(element)}
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-destructive bg-destructive/10 rounded-lg border border-destructive/20">
            Invalid form structure. Please contact the administrator.
          </div>
        )}
      </div>

      <div className="pt-6">
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : submitText}
        </Button>
      </div>
    </form>
  );
}
