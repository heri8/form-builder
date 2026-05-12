export type ElementType =
  | "heading"
  | "paragraph"
  | "separator"
  | "input_text"
  | "input_number"
  | "input_date"
  | "input_textarea"
  | "input_select";

export interface FormElement {
  id: string;
  type: ElementType;
  label?: string;
  content?: string;
  required?: boolean;
  options?: string[]; // for select
}

export interface FormTemplate {
  id: string;
  user_id: string;
  title: string;
  structure: FormElement[];
  created_at: string;
}

export interface Document {
  id: string;
  template_id: string;
  user_id: string;
  content: Record<string, any>;
  created_at: string;
}
