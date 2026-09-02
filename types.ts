export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: number;
  note: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  description: string;
  contribution: string;
  link: string;
}
