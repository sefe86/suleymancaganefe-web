import Image from "next/image";
import Link from "next/link";
import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { profile, procedures, interests } from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 flex items-center opacity-[0.06]">
          <Ecg className="h-40 w-[140%]" color="var(--ink)" strokeWidth={1.5} repeats={14} />
        </div>

        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative">
            <p className="eyebrow">{profile.institutionShort}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-6xl">
              {profile.name}
            </h1>
            <div className="mt-4 w-44 sm:w-56">
              <Ecg className="h-8 w-full" animate repeats={3} />
            </div>
            <p className="mt-6 font-display text-xl text-crimson sm:text-2xl">
              {profile.title} · {profile.specialty}
            </p>
            <p className="mt-2 text-sm uppercase tracking-wide text-ink-faint font-mono">
              {profile.focus}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/iletisim"
                className="rounded-full bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:bg-crimson"
              >
                Randevu / İletişim
              </Link>
              <Link
                href="/hakkimda"
                className="rounded-full border border-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-crimson hover:text-crimson"
              >
                Özgeçmiş
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] border border-crimson/25" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-paper-card shadow-[0_30px_60px_-30px_rgba(16,31,40,0.35)]">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={640}
                height={800}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* PROCEDURES PREVIEW */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Klinik Uygulama"
            title="Yaptığı Özellikli İşlemler"
            description="Girişimsel kardiyoloji ve ileri evre kalp yetersizliği alanında uyguladığı başlıca işlem ve değerlendirme süreçleri."
          />
          <Link
            href="/islemler"
            className="font-mono text-xs uppercase tracking-widest text-crimson hover:underline"
          >
            Tümünü Gör →
          </Link>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {procedures.slice(0, 4).map((p) => (
            <div key={p.title} className="bg-paper-card p-7">
              <h3 className="font-display text-lg text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERESTS */}
      <section className="border-y border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="Uzmanlık Alanları"
            title="İlgi Alanları"
            light
            description="Akademik ve klinik odağının şekillendiği başlıca konular."
          />
          <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {interests.map((it) => (
              <div key={it.title} className="border-b border-paper/15 pb-6">
                <p className="font-display text-lg">{it.title}</p>
                <p className="mt-1 text-sm text-paper/70">{it.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-paper-warm">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Randevu almak veya görüşmek için iletişime geçin.
            </h2>
            <p className="mt-2 text-ink-soft">{profile.institution}</p>
          </div>
          <Link
            href="/iletisim"
            className="whitespace-nowrap rounded-full bg-crimson px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:bg-ink"
          >
            İletişim Bilgileri
          </Link>
        </div>
      </section>
    </>
  );
}
