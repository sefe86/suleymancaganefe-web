import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/content";

export const metadata = {
  title: `İletişim | ${profile.name}`,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <SectionHeading
            eyebrow="Randevu & İletişim"
            title="İletişime Geçin"
            description="Randevu talebi ve sorularınız için kurum bilgileri aşağıdadır."
          />
          <Ecg className="mt-8 h-8 w-56" animate repeats={4} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-line bg-paper-card p-8 sm:p-10">
            <p className="eyebrow">Kurum</p>
            <p className="mt-3 font-display text-2xl text-ink">{profile.institution}</p>
            <p className="mt-2 text-sm text-ink-soft">{profile.city}</p>
          </div>

          <div className="rounded-2xl border border-line bg-ink p-8 text-paper sm:p-10">
            <p className="eyebrow text-crimson-soft">Randevu Notu</p>
            <p className="mt-4 font-display text-2xl leading-snug">
              Randevu için lütfen {profile.institutionShort} üzerinden iletişime geçin.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-paper/70">
              Muayene ve işlem randevuları {profile.institutionShort} bünyesinde
              planlanmaktadır. Acil durumlar için lütfen en yakın sağlık kuruluşuna
              başvurunuz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
