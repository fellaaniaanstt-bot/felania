import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

const HERO_PORTRAIT_URL = '/src/assets/images/hero_felania_portrait_1796184231668.jpg';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="beranda"
      className="bg-white border-b border-[#F5D0E3]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typography & Intro */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#9D174D] tracking-wide">
                D4 Hubungan Masyarakat &amp; Komunikasi Digital · Universitas Negeri Jakarta
              </p>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#231921] leading-[1.12]">
                Felania{' '}
                <span className="font-serif italic font-semibold text-[#BE185D]">
                  Anastasya
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#4E3E4A] leading-relaxed max-w-xl">
                Mahasiswa D4 Humas dan Komunikasi Digital UNJ yang berfokus pada strategi
                komunikasi berbasis data—mulai dari membaca perilaku audiens, merancang jadwal
                tayang yang presisi, hingga mengevaluasi performa engagement secara terukur.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#BE185D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9D174D] min-h-[44px]"
              >
                Lihat Karya &amp; Alur Kerja
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                className="inline-flex items-center justify-center rounded-lg border border-[#EBC2D6] bg-[#FFF7FA] px-6 py-3 text-sm font-semibold text-[#231921] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FCE7F3] min-h-[44px]"
              >
                Tentang Saya
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Studio Portrait */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] sm:min-h-[360px] overflow-hidden rounded-2xl border border-[#F5D0E3] bg-[#FDF2F8]">
              {!imgError ? (
                <img
                  src={HERO_PORTRAIT_URL}
                  alt="Potret editorial Felania Anastasya, mahasiswa D4 Humas dan Komunikasi Digital UNJ"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#FFF5F8] to-[#FCE7F3] p-8 text-center">
                  <Sparkles className="h-8 w-8 text-[#BE185D] mb-3" aria-hidden="true" />
                  <p className="font-serif italic text-2xl font-semibold text-[#231921]">
                    Felania Anastasya
                  </p>
                  <p className="mt-1 text-xs text-[#6B5866]">
                    D4 Humas &amp; Komunikasi Digital · UNJ
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Focus Strip Below Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-[#F5D0E3] pt-8 gap-6 md:gap-8">
          <div className="md:pr-6 md:border-r md:border-[#F5D0E3]">
            <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
              01 · Analisis Audiens
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#231921]">
              Pemetaan Perilaku &amp; Jam Aktif
            </p>
            <p className="mt-1 text-sm text-[#5E4E5A] leading-relaxed">
              Mengidentifikasi kapan audiens paling reseptif sebelum menyusun pesan publik.
            </p>
          </div>

          <div className="md:pr-6 md:border-r md:border-[#F5D0E3]">
            <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
              02 · Penjadwalan Konten
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#231921]">
              Kalender Editorial &amp; Flowchart Waktu
            </p>
            <p className="mt-1 text-sm text-[#5E4E5A] leading-relaxed">
              Menyelaraskan pilar komunikasi, format visual, dan jeda antar unggahan.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
              03 · Evaluasi Performa
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#231921]">
              Monitoring Engagement Terukur
            </p>
            <p className="mt-1 text-sm text-[#5E4E5A] leading-relaxed">
              Mengaudit jangkauan awal, rasio simpan, dan arah perbaikan siklus berikutnya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
