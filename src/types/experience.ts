export interface Experience {
  title: string;
  org: string;
  date: string;
  desc: string;
  category: 'work' | 'org';
  when: number;
  /** One result worth seeing without unfolding the row. */
  highlight?: string;
  /** The CV bullet points, listed on the work experience slide. */
  points?: string[];
}
export interface Achievement {
  photo?: string;
  /** Short placing shown large, e.g. "1st" or "top 12". */
  rank: string;
  highlight?: string;
  title: string;
  org: string;
  desc: string;
  badge: string;
  type: 'win' | 'finalist';
  when: number;
}
