export interface FormField {
  id: string;
  label: string;
  type: string;
}

export interface FormNode {
  id: string;
  name: string;
  fields: FormField[];
}

export interface FormEdge {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: FormNode[];
  edges: FormEdge[];
}

export interface PrefillMapping {
  sourceFormId: string;
  sourceFieldId: string;
}

export interface FormPrefillConfig {
  [targetFieldId: string]: PrefillMapping | null; // null jika tidak ada prefill
}

// ... (Tipe untuk API respons jika diperlukan)