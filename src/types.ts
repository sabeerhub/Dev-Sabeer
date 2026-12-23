export interface Project {
  id: string; // url slug e.g. "submitiv"
  path: string; // /projects/submitiv
  title: string;
  tagline: string;
  description: string;
  category: string;
  featured: boolean;
  metaTitle: string;
  metaDesc: string;
  problem: string;
  architecture: string[];
  features: string[];
  systemFlow: string;
  security: string[];
  techStack: string[];
  stats?: { label: string; value: string }[];
}

export interface BlogPost {
  id: string; // slug
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string; // Markdown or simple blocks
  tags: string[];
}
