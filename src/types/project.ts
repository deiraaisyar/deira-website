export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  date: string;
  category: string;
  description: string;
  summary: string;
  tools: string[]; // apps, frameworks, libraries: shown with logos
  methods?: string[]; // methodology (models, techniques): shown as plain text
  link: string;
  linkLabel: string;
  live?: string;
  thumb?: string;
  variant: 'kenal' | 'umkm' | 'waste' | 'thumbnail' | 'image' | 'generic';
  featured: boolean;
  challenge?: string;
  approach?: string;
  headline?: string;
  results?: { value: string; label: string }[];
  note?: string;
}
