import Link from "next/link";
import { notFound } from "next/navigation";
import Ecg from "@/components/Ecg";
import { profile } from "@/lib/content";
import { getPostBySlug, getPostSlugs, formatPostDate } from "@/lib/posts";

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: `Kalpten Yazılar | ${profile.name}` };
  return { title: `${post.title} | ${profile.name}` };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <section className="border-b border-line bg-paper-warm">
        <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
          <Link
            href="/blog"
            className="font-mono text-xs uppercase tracking-widest text-crimson hover:underline"
          >
            ← Tüm Yazılar
          </Link>
          <p className="eyebrow mt-6">{formatPostDate(post.date)}</p>
          <h1 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <Ecg className="mt-6 h-6 w-40" animate repeats={3} />
          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-xs text-ink-faint"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-6 py-16">
        <div
          className="blog-content"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </>
  );
}
