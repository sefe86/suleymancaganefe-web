import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { interests, profile } from "@/lib/content";

export const metadata = {
  title: `İlgi Alanları | ${profile.name}`,
};

export default function InterestsPage() {
  return (
    <>
      <section className="border-b border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Uzmanlık Alanları"
            light
            title="İlgi Alanları"
            description="Akademik ve klinik odağının şekillendiği başlıca konular."
          />
          <Ecg className="mt-8 h-8 w-56" animate repeats={4} color="var(--crimson-soft)" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2">
          {interests.map((it, i) => (
            <div key={it.title} className="border-b border-line pb-8">
              <span className="font-mono text-xs text-crimson">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-2xl text-ink">{it.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{it.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
