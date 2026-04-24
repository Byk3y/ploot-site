import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { getAllPostMeta, formatDate, type PostMeta } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Build diaries, design opinions, app-shipping anxiety. Irregular posting schedule.",
};

function tagClass(tag: PostMeta["tag"]): string {
  return `tag tag-${tag}`;
}

function renderTitle(title: string) {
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

export default async function BlogIndexPage() {
  const posts = await getAllPostMeta();
  const [featured, ...rest] = posts;

  return (
    <>
      <Nav variant="blog" />
      <main id="main">
        <section className="blog-hero">
          <span className="eyebrow">the blog</span>
          <h1>
            Notes from inside <em>the blob.</em>
          </h1>
          <p>
            Build diaries, design opinions, app-shipping anxiety. Irregular
            posting schedule. No SEO-brained listicles. Written by two humans
            and approved by one mascot.
          </p>
        </section>

        <div className="posts">
          {featured && (
            <article className="post-feature">
              <a
                href={`/blog/${featured.slug}`}
                className="post-feature-visual"
                aria-label={`Read: ${featured.title}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/mascot-ploot.svg" alt="Ploot the mascot" />
              </a>
              <div className="post-feature-text">
                <div className="meta">
                  <span>{formatDate(featured.date)}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                </div>
                <h2>
                  <a href={`/blog/${featured.slug}`}>
                    {renderTitle(featured.title)}
                  </a>
                </h2>
                <p>{featured.excerpt}</p>
                <a href={`/blog/${featured.slug}`} className="read-link">
                  read the post <span className="arrow">→</span>
                </a>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <div className="post-grid">
              {rest.map((post) => (
                <a
                  key={post.slug}
                  className="post-card"
                  href={`/blog/${post.slug}`}
                >
                  <span className={tagClass(post.tag)}>{post.tag}</span>
                  <h3>{renderTitle(post.title)}</h3>
                  <p>{post.excerpt}</p>
                  <div className="row">
                    <span>{formatDate(post.date)}</span>
                    <span>{post.readTime}</span>
                  </div>
                </a>
              ))}
            </div>
          )}

          {posts.length === 0 && (
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                color: "var(--fg3)",
                fontVariationSettings: '"SOFT" 100',
              }}
            >
              nothing here yet. suspicious.
            </p>
          )}
        </div>
      </main>

      <footer className="blog-footer">
        <div>
          © {new Date().getFullYear()} Ploot · made with clay &amp; sprout ·{" "}
          <a href="/">back to the site</a>
        </div>
      </footer>
    </>
  );
}
