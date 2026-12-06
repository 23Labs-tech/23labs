import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { Highlighted } from "@/components/ui/Highlight";
import { JsonLd } from "@/components/site/JsonLd";
import { blogAuthor, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { absoluteUrl, createMetadata } from "@/lib/seo";
import { breadcrumbList, organizationId } from "@/lib/schema";
import { getBaseUrl } from "@/lib/site";

/**
 * Blog post titles aren't individually hand-curated for a highlight
 * phrase (39 posts) - this picks the title's last 2-4 words as the one
 * approved blue phrase, consistently and deterministically, per the
 * highlight rule in DESIGN_SYSTEM.md.
 */
function articleHighlight(title: string): string {
  const words = title.replace(/[?.!]+$/, "").split(" ").filter(Boolean);
  const count = words.length >= 8 ? 4 : words.length >= 5 ? 3 : Math.min(2, words.length);
  return words.slice(-count).join(" ");
}

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return createMetadata({ title: "Blog post", path: "/blog" });

  return createMetadata({
    absoluteTitle: post.seoTitle || `${post.title} | 23Labs`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.featuredImage,
    imageAlt: post.imageAlt,
    imageWidth: 1200,
    imageHeight: 1200,
    keywords: post.categories,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated || post.date,
    authors: [post.author],
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const formattedDate = new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(post.date));

  const relatedPosts = getRelatedPosts(post);

  return (
    <>
      <article className="blog-post">
        <header className="article-hero">
          <div className="container narrow">
            <h1>
              <Highlighted text={post.title} phrase={articleHighlight(post.title)} />
            </h1>
            <p className="article-subheading">{post.description}</p>
            <div className="article-meta">
              <time dateTime={post.date}>{formattedDate}</time>
              <span className="article-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{post.readingTime}</span>
              <span className="article-meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{post.author}</span>
            </div>
            <div className="tag-list">
              {post.categories.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
          </div>
          <div className="container article-image-wrap">
            <Image
              src={post.featuredImage}
              alt={post.imageAlt}
              width={1200}
              height={640}
              preload
              sizes="(max-width: 900px) 100vw, 860px"
              className="article-image"
            />
          </div>
        </header>
        <div className="container narrow">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <footer className="blog-post-author">
            <p className="mono">About the author</p>
            <p className="blog-post-author-name">{post.author}</p>
            <p className="blog-author-bio">{blogAuthor.bio}</p>
          </footer>
        </div>
      </article>
      <RelatedArticles posts={relatedPosts} />
      <ClosingCta
        title="Want to talk about your own project?"
        highlight="your own project"
        body="Tell us where the friction is and we'll show you a practical path forward, no obligation."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              dateModified: post.updated || post.date,
              image: absoluteUrl(post.featuredImage),
              author: {
                "@type": "Organization",
                name: blogAuthor.name,
                description: blogAuthor.bio,
                url: `${getBaseUrl()}/`,
                parentOrganization: { "@id": organizationId() },
              },
              publisher: { "@id": organizationId() },
              articleSection: post.categories,
              mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
              inLanguage: "en-AU",
            },
            breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ],
        }}
      />
    </>
  );
}
