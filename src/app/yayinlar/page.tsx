import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import PublicationList from "@/components/PublicationList";
import { profile, bookEditor, bookChapters, pubs, publicationCategories } from "@/lib/content";

export const metadata = {
  title: `Yayınlar | ${profile.name}`,
};

export default function PublicationsPage() {
  return (
    <>
      <section className="border-b border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Akademik Çalışmalar"
            title="Yayınlar"
            description="Uluslararası ve ulusal hakemli dergilerdeki makaleler, olgu sunumları ve kitap çalışmaları."
          />
          <Ecg className="mt-8 h-8 w-56" animate repeats={4} />
        </div>
      </section>

      {/* BOOK EDITOR + CHAPTERS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="Editörlük" title="Kitap Editörlüğü" />
        <div className="mt-8 rounded-2xl border border-line bg-ink p-8 text-paper">
          <p className="font-display text-2xl leading-snug">{bookEditor.title}</p>
          <p className="mt-3 text-sm text-paper/70">
            {bookEditor.publisher}, {bookEditor.year} · Ortak Editör: {bookEditor.coEditor} · ISBN{" "}
            {bookEditor.isbn}
          </p>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Yazarlık" title="Kitap Bölümleri" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {bookChapters.map((c) => (
              <div key={c.chapter} className="rounded-xl border border-line bg-paper-card p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-crimson">{c.year}</p>
                <p className="mt-2 font-display text-lg text-ink">{c.chapter}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {c.book} · {c.publisher}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATION CATEGORIES */}
      <section className="border-t border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading
            eyebrow="Tam Liste"
            title="Makaleler & Bildiriler"
            description="Kategoriye göre gruplandırılmış, en güncel çalışmadan başlayarak sıralanmış tam yayın listesi."
          />
          <div className="mt-8">
            {publicationCategories.map((cat) => (
              <PublicationList
                key={cat.key}
                title={cat.title}
                description={cat.description}
                items={pubs[cat.key]}
                defaultOpenCount={5}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
