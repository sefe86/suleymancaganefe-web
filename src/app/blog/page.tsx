import Link from "next/link";
import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/content";
import { getAllPosts, formatPostDate } from "@/lib/posts";

export const metadata = {
  title: `Kalpten Yazılar | ${profile.name}`,
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Sağlık Yazıları"
            title="Kalpten Yazılar"
            description="Kalp sağlığı ve kardiyoloji üzerine bilgilendirici yazılar."
          />
          <Ecg className="mt-8 h-8 w-56" animate repeats={4} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {posts.length === 0 ? (
          <p className="text-ink-soft">Henüz yayımlanmış bir yazı bulunmuyor.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-paper-card p-7 transition-colors hover:border-crimson/40"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-crimson">
                  {formatPostDate(post.date)}
                </p>
                <h3 className="mt-3 font-display text-xl leading-snug text-ink group-hover:text-crimson">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
                {post.tags.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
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
                <span className="mt-5 font-mono text-xs uppercase tracking-widest text-crimson">
                  Devamını Oku →
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
