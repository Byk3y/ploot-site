import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export const TAGS = ["build", "craft", "story", "notes"] as const;
export type Tag = (typeof TAGS)[number];

const FrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/, "slug must be kebab-case"),
  tag: z.enum(TAGS),
  date: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
    message: "date must be ISO-parseable (YYYY-MM-DD)",
  }),
  readTime: z.string().min(1),
  excerpt: z.string().min(1),
  author: z.string().min(1),
});

export type Frontmatter = z.infer<typeof FrontmatterSchema>;
export type Post = Frontmatter & { content: string };
export type PostMeta = Frontmatter;

async function readAllFiles(): Promise<string[]> {
  try {
    const entries = await fs.readdir(BLOG_DIR);
    return entries.filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function parseFile(filename: string): Promise<Post> {
  const filePath = path.join(BLOG_DIR, filename);
  const raw = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(raw);
  const result = FrontmatterSchema.safeParse(data);
  if (!result.success) {
    const msg = result.error.issues
      .map((i) => `${i.path.join(".")}: ${i.message}`)
      .join("; ");
    throw new Error(`Invalid frontmatter in ${filename} — ${msg}`);
  }
  return { ...result.data, content };
}

export async function getAllPosts(): Promise<Post[]> {
  const files = await readAllFiles();
  const posts = await Promise.all(files.map(parseFile));
  return posts.sort(
    (a, b) => Date.parse(b.date) - Date.parse(a.date)
  );
}

export async function getAllPostMeta(): Promise<PostMeta[]> {
  const posts = await getAllPosts();
  return posts.map(({ content: _content, ...meta }) => meta);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await getAllPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d
    .toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .toLowerCase();
}
