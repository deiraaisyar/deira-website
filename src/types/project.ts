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
  /** Methodology diagram, shown in the project details and on the deck slide. */
  architecture?: string;
  /** Silent screen recordings: a short loop for the card and a longer one for the details. */
  video?: { preview: string; full: string };
  challenge?: string;
  approach?: string;
  headline?: string;
  results?: { value: string; label: string }[];
  note?: string;
}
