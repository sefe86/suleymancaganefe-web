import Link from "next/link";
import Ecg from "./Ecg";
import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <Ecg className="mb-8 h-6 w-full opacity-40" color="var(--crimson-soft)" repeats={10} />
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl">{profile.name}</p>
            <p className="mt-2 text-sm text-paper/70">
              {profile.title} · {profile.specialty}
            </p>
            <p className="mt-1 text-sm text-paper/70">{profile.institutionShort}</p>
          </div>
          <div>
            <p className="eyebrow text-paper/50">Site</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link className="hover:text-crimson-soft" href="/hakkimda">Hakkımda</Link></li>
              <li><Link className="hover:text-crimson-soft" href="/islemler">Özellikli İşlemler</Link></li>
              <li><Link className="hover:text-crimson-soft" href="/ilgi-alanlari">İlgi Alanları</Link></li>
              <li><Link className="hover:text-crimson-soft" href="/yayinlar">Yayınlar</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/50">İletişim</p>
            <ul className="mt-3 space-y-2 text-sm text-paper/80">
              <li>{profile.institution}</li>
              <li>{profile.city}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}. Tüm hakları saklıdır.</p>
          <p>{profile.institutionShort}</p>
        </div>
      </div>
    </footer>
  );
}
