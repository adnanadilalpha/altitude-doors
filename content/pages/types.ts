export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "cta"; label: string; href: string };

export type ContentSection = {
  id?: string;
  title?: string;
  body?: string;
  image?: { src: string; alt: string };
  blocks?: ContentBlock[];
  links?: { label: string; href: string; body?: string; image?: string }[];
};

export type PageContent = {
  slug: string;
  title: string;
  description: string;
  eyebrow?: string;
  intro: string;
  highlights?: { label: string; detail: string }[];
  related?: { label: string; href: string }[];
  sections: ContentSection[];
};
