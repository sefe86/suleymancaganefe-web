import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { procedures, profile } from "@/lib/content";

export const metadata = {
  title: `Özellikli İşlemler | ${profile.name}`,
};

export default function ProceduresPage() {
  return (
    <>
      <section className="border-b border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Klinik Uygulama"
            title="Yaptığı Özellikli İşlemler"
            description="Girişimsel kardiyoloji, yapısal kalp hastalıkları ve ileri evre kalp yetersizliği alanlarında uyguladığı başlıca işlem ve değerlendirme süreçleri."
          />
          <Ecg className="mt-8 h-8 w-56" animate repeats={4} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {procedures.map((p, i) => (
            <div key={p.title} className="bg-paper-card p-8">
              <span className="font-mono text-xs text-crimson">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-ink-faint">
          İşlem öncesi değerlendirme, endikasyon ve uygunluk her hasta için ayrı ayrı belirlenir.
          Belirli bir işlemle ilgili detaylı bilgi almak için iletişim bölümünden randevu
          talebinde bulunabilirsiniz.
        </p>
      </section>
    </>
  );
}
