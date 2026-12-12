import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "D2C and B2B marketing notes on acquisition, conversion, pipeline, and the numbers that show whether growth is paying for itself.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-xs uppercase tracking-[0.22em] text-muted">Writing</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight">
        Shopify revenue, then the demand system.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        D2C notes on conversion, acquisition, and repeat purchase, and B2B notes
        on pipeline, positioning, and the handoff to sales. Every piece ends on
        the same 30-minute call.
      </p>
      <ul className="mt-12 divide-y divide-line border-y border-line">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="block py-6 hover:text-accent">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                {formatDate(post.date)} · {post.pillar === "b2b" ? "B2B" : "D2C"}
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-snug text-foreground">
                {post.title}
              </h2>
              <p className="mt-2 text-muted">{post.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
