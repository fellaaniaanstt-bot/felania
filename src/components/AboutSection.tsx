import { BookOpen } from 'lucide-react';
import { useState } from 'react';

const WORKSPACE_IMAGE_URL = '/src/assets/images/workspace_editorial_pink_1796184232520.jpg';

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="tentang"
      className="bg-[#FFF7FA] border-b border-[#F5D0E3]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Visual Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#F5D0E3] bg-white">
              {!imgError ? (
                <img
                  src={WORKSPACE_IMAGE_URL}
                  alt="Meja kerja strategi konten Felania Anastasya bernuansa putih dan pink muda"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-[#FDF2F8] p-8 text-center">
                  <BookOpen className="h-8 w-8 text-[#BE185D] mb-3" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#231921]">
                    Ruang Kerja Strategi Komunikasi
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#BE185D]">
              Tentang Saya
            </p>

            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#231921]">
              Menggabungkan kepekaan Hubungan Masyarakat dengan ketelitian data digital.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#4E3E4A] leading-relaxed">
              <p>
                Saya <strong className="font-semibold text-[#231921]">Felania Anastasya</strong>,
                mahasiswa Program Studi Sarjana Terapan (D4) Hubungan Masyarakat dan Komunikasi
                Digital di <strong className="font-semibold text-[#231921]">Universitas Negeri Jakarta (UNJ)</strong>.
                Dalam praktik komunikasi modern, saya percaya pesan yang kuat bukan hanya soal
                visual yang rapi, tetapi juga ketepatan membaca siapa audiensnya dan kapan mereka
                siap mendengarkan.
              </p>
              <p>
                Melalui perkuliahan terapan dan proyek komunikasi digital, saya terbiasa menyusun
                alur kerja terstruktur—dimulai dari riset perilaku audiens, pemetaan waktu unggah
                menggunakan logika keputusan yang jelas, hingga evaluasi performa pasca-publikasi
                agar setiap konten memberi dampak nyata.
              </p>
            </div>

            {/* Clean Unboxed Metadata Grid */}
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#F0C8DC] pt-6">
              <div>
                <dt className="text-xs font-medium text-[#6B5866]">Program Studi</dt>
                <dd className="mt-1 text-sm font-semibold text-[#231921]">
                  D4 Humas &amp; Komunikasi Digital
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6B5866]">Institusi</dt>
                <dd className="mt-1 text-sm font-semibold text-[#231921]">
                  Universitas Negeri Jakarta
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6B5866]">Pendekatan Kerja</dt>
                <dd className="mt-1 text-sm font-semibold text-[#231921]">
                  Terstruktur · Empatik · Berbasis Data
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
