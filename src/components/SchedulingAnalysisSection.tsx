import { Calendar, Clock } from 'lucide-react';
import { useState } from 'react';
import { PLATFORM_SCHEDULES, PlatformSchedule, SCHEDULING_STEPS } from '../data/portfolioData';

export default function SchedulingAnalysisSection() {
  const [selectedPlatformId, setSelectedPlatformId] =
    useState<PlatformSchedule['id']>('instagram');

  const activePlatform =
    PLATFORM_SCHEDULES.find((p) => p.id === selectedPlatformId) ?? PLATFORM_SCHEDULES[0];

  return (
    <div className="rounded-2xl border border-[#F5D0E3] bg-white p-5 sm:p-8">
      {/* Header */}
      <div className="max-w-2xl border-b border-[#F5D0E3] pb-6">
        <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
          Karya 02 · Metodologi Editorial
        </p>
        <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#231921]">
          Proses Analisis Penjadwalan Konten
        </h3>
        <p className="mt-2 text-sm text-[#5E4E5A] leading-relaxed">
          Penjadwalan konten bukan sekadar mengisi kalender harian. Berikut adalah empat langkah
          analisis untuk menjaga keseimbangan topik, ritme format, dan relevansi lintas platform.
        </p>
      </div>

      {/* 4 Analytical Steps Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {SCHEDULING_STEPS.map((step) => (
          <div
            key={step.number}
            className="rounded-xl border border-[#F5D0E3] bg-[#FFF9FB] p-5 flex flex-col justify-between"
          >
            <div>
              <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
                Langkah {step.number}
              </span>
              <h4 className="mt-1.5 text-base font-bold text-[#231921]">{step.title}</h4>
              <p className="mt-2 text-sm text-[#4E3E4A] leading-relaxed">{step.description}</p>
            </div>
            <p className="mt-4 pt-3 border-t border-[#F0D5E4] text-xs font-medium text-[#9D174D]">
              Pertanyaan Uji: {step.keyQuestion}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Platform Schedule Matrix */}
      <div className="mt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-base sm:text-lg font-bold text-[#231921]">
              Matriks Implementasi Jadwal Per Platform
            </h4>
            <p className="text-xs sm:text-sm text-[#5E4E5A] mt-0.5">
              Pilih platform untuk melihat rasionalisasi hari, jam tayang, dan format konten.
            </p>
          </div>

          {/* Segmented Platform Switcher */}
          <div
            role="tablist"
            aria-label="Pilih Platform Penjadwalan"
            className="inline-flex items-center gap-1 rounded-xl bg-[#FFF5F8] border border-[#F5D0E3] p-1 self-start sm:self-auto"
          >
            {PLATFORM_SCHEDULES.map((platform) => {
              const isActive = platform.id === selectedPlatformId;
              return (
                <button
                  key={platform.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedPlatformId(platform.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isActive
                      ? 'bg-[#BE185D] text-white'
                      : 'text-[#4E3E4A] hover:text-[#231921] hover:bg-white/70'
                  }`}
                >
                  {platform.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Platform Summary Row */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-[#F5D0E3] bg-[#FFF7FA] p-4 sm:p-5">
          <div>
            <p className="text-xs font-medium text-[#6B5866]">Perilaku Audiens</p>
            <p className="mt-1 text-xs sm:text-sm font-medium text-[#231921] leading-relaxed">
              {activePlatform.audienceBehavior}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B5866] flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
              Ritme Publikasi
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#231921]">
              {activePlatform.cadenceSummary}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#6B5866] flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
              Jendela Waktu Utama
            </p>
            <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#BE185D] tabular-nums">
              {activePlatform.bestWindows}
            </p>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="mt-5 hidden md:block overflow-hidden rounded-xl border border-[#F5D0E3]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FFF5F8] border-b border-[#F5D0E3] text-xs font-semibold text-[#5E4E5A]">
                <th className="py-3.5 px-4">Hari</th>
                <th className="py-3.5 px-4">Jam Tayang</th>
                <th className="py-3.5 px-4">Format</th>
                <th className="py-3.5 px-4">Pilar Konten</th>
                <th className="py-3.5 px-4">Alasan Analisis Penjadwalan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5D0E3] text-sm">
              {activePlatform.rows.map((row) => (
                <tr key={row.day} className="bg-white hover:bg-[#FFF9FB] transition-colors">
                  <td className="py-4 px-4 font-semibold text-[#231921] whitespace-nowrap">
                    {row.day}
                  </td>
                  <td className="py-4 px-4 font-mono text-xs font-medium text-[#BE185D] tabular-nums whitespace-nowrap">
                    {row.time}
                  </td>
                  <td className="py-4 px-4 text-[#3D2F39] whitespace-nowrap">{row.format}</td>
                  <td className="py-4 px-4 font-medium text-[#231921]">{row.pillar}</td>
                  <td className="py-4 px-4 text-xs text-[#5E4E5A] leading-relaxed">
                    {row.rationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Neat Stacked Cards (Rapi di HP) */}
        <div className="mt-5 space-y-3 md:hidden">
          {activePlatform.rows.map((row) => (
            <div
              key={row.day}
              className="rounded-xl border border-[#F5D0E3] bg-white p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#F5D0E3] pb-2">
                <span className="text-sm font-bold text-[#231921]">{row.day}</span>
                <span className="font-mono text-xs font-semibold text-[#BE185D] tabular-nums">
                  {row.time}
                </span>
              </div>
              <p className="text-xs font-medium text-[#6B5866]">
                {row.format} · <span className="text-[#231921]">{row.pillar}</span>
              </p>
              <p className="text-xs text-[#4E3E4A] leading-relaxed">{row.rationale}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
