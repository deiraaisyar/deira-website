export interface Experience {
  title: string;
  org: string;
  date: string;
  desc: string;
  category: 'work' | 'org';
  when: number;
}
export interface Achievement {
  title: string;
  org: string;
  desc: string;
  badge: string;
  type: 'win' | 'finalist';
  when: number;
}
