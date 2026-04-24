import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Nav } from "@/components/Nav";
import { getAllPostMeta, getPostBySlug, formatDate } from "@/lib/blog";

type RouteParams = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPostMeta();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: RouteParams
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function authorInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase();
}

export default async function PostPage({ params }: RouteParams) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Nav variant="post" />
      <main id="main">
        <article className="post-article">
          <span className={`tag tag-${post.tag}`}>{post.tag}</span>
          <h1>{renderTitleWithEmphasis(post.title)}</h1>
          <div className="meta">
            <span className="author">
              <span className="dot">{authorInitial(post.author)}</span>{" "}
              {post.author}
            </span>
            <span>·</span>
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <MDXRemote source={post.content} />
        </article>
      </main>

      <footer
        style={{
          background: "var(--ploot-ink-100)",
          borderTop: "2px solid var(--border-ink)",
          padding: 32,
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--fg3)",
        }}
      >
        <div>
          © {new Date().getFullYear()} Ploot · made with clay &amp; sprout
        </div>
      </footer>
    </>
  );
}

// Titles may wrap part of the string in *asterisks* to render as <em> (clay).
// If no asterisks are present, render plainly.
function renderTitleWithEmphasis(title: string) {
  const parts = title.split(/(\*[^*]+\*)/g).filter(Boolean);
  if (parts.length === 1) return title;
  return parts.map((chunk, i) =>
    chunk.startsWith("*") && chunk.endsWith("*") ? (
      <em key={i}>{chunk.slice(1, -1)}</em>
    ) : (
      <span key={i}>{chunk}</span>
    )
  );
}
