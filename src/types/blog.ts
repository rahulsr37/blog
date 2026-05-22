export interface Blog {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
}

export type BlogDraft = Pick<Blog, "title" | "content">;
