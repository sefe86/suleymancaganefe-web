# süleymancaganefe.com

Doç. Dr. Süleyman Çağan Efe için Next.js ile hazırlanmış kişisel/akademik web sitesi.

## Sayfalar

- `/` — Ana sayfa (özet, öne çıkanlar)
- `/hakkimda` — Özgeçmiş, eğitim, iş tecrübesi, üyelikler
- `/islemler` — Yaptığı özellikli işlemler
- `/ilgi-alanlari` — İlgi alanları ve kitap bölümleri
- `/yayinlar` — Tüm yayınlar (makaleler, olgu sunumları, bildiriler, kitap editörlüğü)
- `/iletisim` — İletişim bilgileri

İçerik `src/lib/content.ts` ve `src/lib/publications.json` dosyalarında tutulur — metin
değişiklikleri için kod bilmenize gerek yok, sadece bu dosyalardaki ilgili satırı düzenlemeniz
yeterli.

## Yerel geliştirme

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Yayına alma (önerilen: Vercel)

1. Bu klasörü bir GitHub reposuna yükleyin.
2. vercel.com üzerinden ücretsiz bir hesap açıp "Add New Project" ile bu repoyu içe aktarın.
   Next.js otomatik olarak tanınır, ekstra ayar gerekmez.
3. Deploy tamamlandıktan sonra Vercel proje ayarlarından Domains bölümüne girip
   suleymancaganefe.com alan adınızı ekleyin. Vercel, domain sağlayıcınızda tanımlamanız
   gereken DNS kayıtlarını (A / CNAME) gösterecektir.
4. DNS kayıtlarını domain sağlayıcınızın panelinden ekledikten sonra (birkaç saat içinde)
   site https://suleymancaganefe.com adresinde yayında olur.

## Fotoğraf ve içerik güncelleme

- Profil fotoğrafı: `public/images/profile.jpg`
- Metinler: `src/lib/content.ts`
- Yayın listesi: `src/lib/publications.json`

Bir değişiklik yaptıktan sonra `npm run build` ile hatasız derlendiğini kontrol edebilir,
GitHub'a push ettiğinizde Vercel siteyi otomatik olarak yeniden yayına alır.
