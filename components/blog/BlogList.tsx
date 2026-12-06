import { BlogCard } from "@/components/blog/BlogCard";
import { DetailPageHero } from "@/components/sections/DetailPageHero";
import type { BlogPost } from "@/lib/blog";

type BlogListProps = {
  posts: BlogPost[];
};

export function BlogList({ posts }: BlogListProps) {
  return (
    <>
      <DetailPageHero
        eyebrow="Insights"
        title="Practical notes from inside our own projects"
        highlight="own projects"
        description="Short, honest write-ups on automation, software, and AI, no fluff, written from what we actually run into building this stuff for clients."
        primaryCta={{ label: "Let's talk", href: "/contact" }}
      />
      <section className="sec no-top">
        <div className="wrap">
          <div className="blog-grid-full reveal" id="blogGrid">
            {posts.map((post) => (
              <BlogCard post={post} key={post.slug} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
