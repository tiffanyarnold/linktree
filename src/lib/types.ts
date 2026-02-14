export interface LinkItem {
  title: string;
  url: string;
}

export interface Profile {
  id: string;
  display_name: string;
  slug: string;
  links: LinkItem[];
  created_at: string | null;
}
