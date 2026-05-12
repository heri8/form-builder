"use client";

import React, { useState } from "react";
import { Plus, Trash2, GripVertical, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { FormElement, ElementType } from "@/types/form";
import { v4 as uuidv4 } from "uuid";

interface FormBuilderProps {
  initialStructure?: FormElement[];
  onSave: (structure: FormElement[]) => void;
}

export function FormBuilder({ initialStructure = [], onSave }: FormBuilderProps) {
  const [elements, setElements] = useState<FormElement[]>(initialStructure);

  const addElement = (type: ElementType) => {
    const newElement: FormElement = {
      id: uuidv4(),
      type,
      label: type.startsWith("input_") ? "New Label" : undefined,
      content: type === "heading" || type === "paragraph" ? "Enter text here" : undefined,
    };
    setElements([...elements, newElement]);
  };

  const removeElement = (id: string) => {
    setElements(elements.filter((e) => e.id !== id));
  };

  const updateElement = (id: string, updates: Partial<FormElement>) => {
    setElements(elements.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };

  const moveElement = (index: number, direction: "up" | "down") => {
    const newElements = [...elements];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < newElements.length) {
      [newElements[index], newElements[targetIndex]] = [newElements[targetIndex], newElements[index]];
      setElements(newElements);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="md:col-span-1 h-fit sticky top-6">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Add Elements</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase">Static</Label>
              <div className="grid grid-cols-1 gap-2">
                <Button variant="outline" size="sm" onClick={() => addElement("heading")}>Heading</Button>
                <Button variant="outline" size="sm" onClick={() => addElement("paragraph")}>Paragraph</Button>
                <Button variant="outline" size="sm" onClick={() => addElement("separator")}>Separator</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase">Inputs</Label>
              <div className="grid grid-cols-1 gap-2">
                <Button variant="outline" size="sm" onClick={() => addElement("input_text")}>Text Input</Button>
                <Button variant="outline" size="sm" onClick={() => addElement("input_number")}>Number Input</Button>
                <Button variant="outline" size="sm" onClick={() => addElement("input_date")}>Date Picker</Button>
                <Button variant="outline" size="sm" onClick={() => addElement("input_textarea")}>TextArea</Button>
              </div>
            </div>
          </div>
          <Separator className="my-4" />
          <Button className="w-full" onClick={() => onSave(elements)}>Save Template</Button>
        </CardContent>
      </Card>

      <div className="md:col-span-3 space-y-4">
        {elements.length === 0 ? (
          <div className="border-2 border-dashed rounded-lg p-12 text-center text-muted-foreground">
            No elements added yet. Click on the left to add elements.
          </div>
        ) : (
          elements.map((element, index) => (
            <Card key={element.id} className="group relative">
              <CardContent className="p-4 flex gap-4">
                <div className="flex flex-col gap-1 justify-center">
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => moveElement(index, "up")} disabled={index === 0}>
                    <Plus className="rotate-45" size={14} />
                  </Button>
                  <GripVertical className="text-muted-foreground mx-auto" size={16} />
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => moveElement(index, "down")} disabled={index === elements.length - 1}>
                    <Plus className="rotate-135" size={14} />
                  </Button>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {element.type.replace("_", " ")}
                    </span>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeElement(element.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </div>

                  {element.type === "heading" || element.type === "paragraph" ? (
                    <Input 
                      value={element.content} 
                      onChange={(e) => updateElement(element.id, { content: e.target.value })}
                      placeholder="Enter content..."
                    />
                  ) : element.type === "separator" ? (
                    <Separator className="my-4" />
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label className="text-xs">Label</Label>
                        <Input 
                          value={element.label} 
                          onChange={(e) => updateElement(element.id, { label: e.target.value })}
                        />
                      </div>
                      <div className="flex items-end gap-4">
                         <div className="flex items-center space-x-2">
                           <input 
                             type="checkbox" 
                             checked={element.required} 
                             onChange={(e) => updateElement(element.id, { required: e.target.checked })}
                             id={`req-${element.id}`}
                           />
                           <Label htmlFor={`req-${element.id}`} className="text-xs cursor-pointer">Required</Label>
                         </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
