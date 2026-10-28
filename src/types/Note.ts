export interface Note {
  id: string;
  title: string;
  content: string;
  created_at: Date;
  updated_at: Date;
  category: string | null;
  priority: string | null;
}
