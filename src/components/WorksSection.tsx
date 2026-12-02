import { useState } from 'react';
import MonitoringEvaluationSection from './MonitoringEvaluationSection';
import SchedulingAnalysisSection from './SchedulingAnalysisSection';
import UploadTimingFlowchart from './UploadTimingFlowchart';

type KaryaFilter = 'semua' | 'flowchart' | 'penjadwalan' | 'monitoring';

const FILTER_OPTIONS: { id: KaryaFilter; label: string }[] = [
  { id: 'semua', label: 'Semua Karya' },
  { id: 'flowchart', label: '01. Flowchart Waktu Unggah' },
  { id: 'penjadwalan', label: '02. Analisis Penjadwalan' },
  { id: 'monitoring', label: '03. Monitoring & Evaluasi' },
];

export default function WorksSection() {
  const [filter, setFilter] = useState<KaryaFilter>('semua');

  return (
    <section id="karya" className="bg-[#FFF9FB] border-b border-[#F5D0E3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Section Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#BE185D]">
              Karya &amp; Studi Proses
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#231921]">
              Alur kerja strategis dalam praktik komunikasi digital.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5E4E5A] leading-relaxed">
              Eksplorasi interaktif mulai dari cara menentukan waktu unggah terbaik, menganalisis
              jadwal konten mingguan, hingga tahapan memantau dan mengevaluasi performa engagement.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter Karya Strategi Konten"
            className="flex flex-wrap gap-1.5 rounded-xl bg-white border border-[#F5D0E3] p-1.5 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isActive
                      ? 'bg-[#BE185D] text-white'
                      : 'text-[#4E3E4A] hover:bg-[#FFF5F8] hover:text-[#231921]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Karya Modules */}
        <div className="mt-10 space-y-10">
          {(filter === 'semua' || filter === 'flowchart') && <UploadTimingFlowchart />}
          {(filter === 'semua' || filter === 'penjadwalan') && <SchedulingAnalysisSection />}
          {(filter === 'semua' || filter === 'monitoring') && <MonitoringEvaluationSection />}
        </div>
      </div>
    </section>
  );
}
