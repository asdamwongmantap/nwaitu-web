import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { IkonUnduh } from '@/components/Ikon';
import { IkonYouTube } from '@/components/IkonMerek';
import Menu from '@/components/Menu';
import Pwa, { PanelPwa } from '@/components/Pwa';
import TombolTema from '@/components/TombolTema';
import { amiri, jakarta } from '@/lib/fonts';
import { OG_DASAR } from '@/lib/seo';
import { artikel, situs } from '@/lib/situs';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: { default: `${situs.nama}: ${situs.tagline}`, template: `%s | ${situs.nama}` },
  description: situs.deskripsi,
  applicationName: situs.nama,
  openGraph: { ...OG_DASAR, type: 'website' },
  twitter: { card: 'summary_large_image' },
  // Verifikasi Google Search Console (metode tag HTML): isi `verifikasiGoogle` di lib/situs.ts
  // (atau env GOOGLE_SITE_VERIFICATION). Tidak perlu bila verifikasi memakai record TXT di DNS.
  ...((situs.verifikasiGoogle || process.env.GOOGLE_SITE_VERIFICATION) && {
    verification: { google: situs.verifikasiGoogle || process.env.GOOGLE_SITE_VERIFICATION },
  }),
  appleWebApp: { capable: true, title: situs.nama, statusBarStyle: 'black-translucent' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/img/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/img/apple-touch-icon.png',
  },
};

export const viewport: Viewport = { themeColor: '#0e3b2e' };

// Dijalankan sebelum halaman tampil: pasang tema pilihan pengunjung (default terang, tidak mengikuti OS).
// Halaman yang disimpan ke perangkat agar bisa dibuka offline (lihat public/sw.js).
const HALAMAN_OFFLINE = ['/offline/', '/', '/jadwal-sholat/', '/artikel/', ...artikel.map((a) => `/artikel/${a.slug}/`)];

const SKRIP_TEMA = `(function(){try{var t=localStorage.getItem("nawaitu-tema");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light" className={`${jakarta.variable} ${amiri.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_TEMA }} />
      </head>
      <body>
        <header className="top">
          <div className="wrap">
            <Link className="logo" href="/">
              <img src="/img/logo.png" alt="" width={22} height={28} />
              {situs.nama}
            </Link>
            {situs.playStore && (
              <a className="tombol-unduh" href={situs.playStore} rel="noopener" aria-label={`Unduh aplikasi ${situs.nama} di Google Play`}>
                <IkonUnduh />
                <span className="tu-label">
                  Unduh<span className="tu-panjang"> aplikasi</span>
                </span>
              </a>
            )}
            <TombolTema />
            <Menu />
          </div>
        </header>
        <Pwa halaman={HALAMAN_OFFLINE} />
        {children}
        <footer>
          <div className="wrap kaki">
            <div className="kaki-merek">
              <Link className="logo" href="/">
                <img src="/img/logo.png" alt="" width={22} height={28} />
                {situs.nama}
              </Link>
              <p>{situs.tagline}. Jadwal shalat, kajian, dan artikel ibadah dalam satu tempat.</p>
              {situs.youtube && (
                <a className="kaki-youtube" href={situs.youtube} target="_blank" rel="noopener noreferrer">
                  <IkonYouTube />
                  Tonton di YouTube
                </a>
              )}
            </div>
            <nav className="kaki-tautan" aria-label="Tautan di kaki halaman">
              <Link href="/jadwal-sholat/">Jadwal Shalat</Link>
              <Link href="/masjid-terdekat/">Masjid & Sekolah</Link>
              <Link href="/kajian/">Kajian</Link>
              <Link href="/artikel/">Artikel</Link>
              {situs.komunitas && (
                <a href={situs.komunitas} target="_blank" rel="noopener noreferrer">
                  Komunitas WhatsApp
                </a>
              )}
              {situs.playStore && (
                <a href={situs.playStore} rel="noopener">
                  Aplikasi Android
                </a>
              )}
            </nav>
            <div className="kaki-catatan">
              <p>
                © {new Date().getFullYear()} {situs.nama}. Jadwal shalat bersumber dari Kemenag RI (Bimas Islam) melalui
                API <a href="https://equran.id" rel="noopener">EQuran.id</a>.
              </p>
              <p>Jadwal kajian dihimpun otomatis dari pengumuman publik; selalu cek sumbernya sebelum berangkat.</p>
              <PanelPwa />
            </div>
          </div>
        </footer>
        {/* Vercel Web Analytics: hitung kunjungan halaman; tidak aktif saat `next dev`. */}
        <Analytics />
      </body>
    </html>
  );
}
