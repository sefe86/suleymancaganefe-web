import Image from "next/image";
import Ecg from "@/components/Ecg";
import SectionHeading from "@/components/SectionHeading";
import { profile, education, memberships, gallery } from "@/lib/content";

export const metadata = {
  title: `Hakkımda | ${profile.name}`,
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="mx-auto w-full max-w-xs lg:mx-0">
            <div className="overflow-hidden rounded-2xl border border-line bg-paper-card">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={640}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="eyebrow">Hakkımda</p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-2 font-display text-xl text-crimson">
              {profile.title} · {profile.specialty}
            </p>
            <Ecg className="mt-5 h-6 w-40" animate repeats={3} />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {profile.name}, kardiyoloji uzmanlık eğitimini Kartal Koşuyolu Yüksek İhtisas
              Eğitim ve Araştırma Hastanesi&apos;nde tamamladıktan sonra aynı kurumda uzman
              doktor ve halen doçent doktor olarak görev yapmaktadır. Çalışmaları girişimsel
              kardiyoloji, yapısal kalp hastalıkları ve ileri evre kalp yetersizliği üzerine
              yoğunlaşmakta; klinik pratiğinin yanı sıra aktif olarak akademik araştırma ve
              yayın faaliyetlerini sürdürmektedir.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="Akademik Geçmiş" title="Eğitim" />
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {education.map((e) => (
            <div key={e.degree} className="bg-paper-card p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-crimson">{e.years}</p>
              <h3 className="mt-2 font-display text-lg text-ink">{e.degree}</h3>
              <p className="mt-1 text-sm text-ink-soft">{e.school}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid max-w-xl gap-6 sm:grid-cols-2">
            {gallery.map((g) => (
              <figure
                key={g.src}
                className="mx-auto w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-paper-card"
              >
                <div className="relative aspect-[4/5]">
                  <Image src={g.src} alt={g.alt} fill className="object-cover" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIPS */}
      <section className="border-t border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeading eyebrow="Üyelikler" title="Bilimsel ve Mesleki Kuruluşlar" />
          <div className="mt-8 flex flex-wrap gap-3">
            {memberships.map((m) => (
              <span
                key={m}
                className="rounded-full border border-line bg-paper-card px-5 py-2.5 text-sm text-ink-soft"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
