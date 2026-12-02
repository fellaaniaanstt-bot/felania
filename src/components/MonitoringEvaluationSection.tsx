import { BarChart3, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { CASE_PRESETS, MONITORING_STAGES } from '../data/portfolioData';

export default function MonitoringEvaluationSection() {
  const [activeStageId, setActiveStageId] = useState<string>(MONITORING_STAGES[0].id);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(CASE_PRESETS[0].id);

  const activePreset =
    CASE_PRESETS.find((c) => c.id === selectedPresetId) ?? CASE_PRESETS[0];

  const [reach, setReach] = useState<number>(activePreset.reach);
  const [likes, setLikes] = useState<number>(activePreset.likes);
  const [comments, setComments] = useState<number>(activePreset.comments);
  const [saves, setSaves] = useState<number>(activePreset.saves);
  const [shares, setShares] = useState<number>(activePreset.shares);

  const handleSelectPreset = (presetId: string) => {
    setSelectedPresetId(presetId);
    const found = CASE_PRESETS.find((c) => c.id === presetId);
    if (found) {
      setReach(found.reach);
      setLikes(found.likes);
      setComments(found.comments);
      setSaves(found.saves);
      setShares(found.shares);
    }
  };

  const activeStage =
    MONITORING_STAGES.find((stage) => stage.id === activeStageId) ?? MONITORING_STAGES[0];

  const totalInteractions = likes + comments + saves + shares;
  const safeReach = Math.max(reach, 1);
  const engagementRate = (totalInteractions / safeReach) * 100;
  const highIntentRate = ((saves + shares) / safeReach) * 100;

  const evaluationVerdict = (() => {
    if (engagementRate >= 9 || highIntentRate >= 3.5) {
      return {
        status: 'Performa Sangat Baik · Pertahankan & Replikasi',
        tone: 'text-[#9D174D] bg-[#FCE7F3] border-[#F0A8CA]',
        recommendation:
          'Format, gaya pembuka, dan jam tayang konten ini terbukti mendorong interaksi bermakna (Simpan & Bagikan). Jadikan template untuk seri konten minggu depan.',
      };
    }
    if (engagementRate >= 5) {
      return {
        status: 'Performa Stabil · Optimalkan CTA & Simpan',
        tone: 'text-[#6B2145] bg-[#FFF5F8] border-[#E8B4CD]',
        recommendation:
          'Jangkauan dan suka sudah cukup sehat, tetapi ajakan untuk menyimpan atau berdiskusi di kolom komentar masih bisa diperkuat di slide penutup.',
      };
    }
    return {
      status: 'Perlu Evaluasi · Tinjau Hook & Jam Tayang',
      tone: 'text-[#4E3E4A] bg-[#F8F3F6] border-[#DFCFD7]',
      recommendation:
        'Interaksi relatif rendah terhadap jangkauan. Periksa kembali kejelasan judul pada 3 detik pertama serta uji ulang jam tayang melalui flowchart penjadwalan.',
    };
  })();

  return (
    <div className="rounded-2xl border border-[#F5D0E3] bg-white p-5 sm:p-8">
      {/* Module Header */}
      <div className="max-w-2xl border-b border-[#F5D0E3] pb-6">
        <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
          Karya 03 · Siklus Evaluasi Berkelanjutan
        </p>
        <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#231921]">
          Tahapan Monitoring Engagement &amp; Evaluasi Konten
        </h3>
        <p className="mt-2 text-sm text-[#5E4E5A] leading-relaxed">
          Lima tahapan terstruktur untuk memantau performa konten pasca-unggah dan mengubah angka
          metrik menjadi rekomendasi perbaikan yang terukur.
        </p>
      </div>

      {/* 5-Stage Interactive Stepper */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Stage List */}
        <div
          className="lg:col-span-5 space-y-2.5"
          role="tablist"
          aria-label="Tahapan Monitoring Engagement"
        >
          {MONITORING_STAGES.map((stage) => {
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageId(stage.id)}
                className={`w-full text-left rounded-xl border p-4 transition-colors duration-150 min-h-[44px] ${
                  isActive
                    ? 'border-[#BE185D] bg-[#FFF5F8]'
                    : 'border-[#F0D9E5] bg-white hover:bg-[#FFF9FB]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
                    Tahap {stage.number}
                  </span>
                  <span className="text-xs text-[#6B5866]">{stage.timeframe}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#231921]">{stage.title}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail */}
        <div
          role="tabpanel"
          className="lg:col-span-7 rounded-2xl border border-[#F5D0E3] bg-[#FFF9FB] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5D0E3] pb-3.5">
            <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
              Tahap {activeStage.number} · {activeStage.timeframe}
            </span>
          </div>

          <h4 className="mt-4 text-lg sm:text-xl font-bold text-[#231921]">
            {activeStage.title}
          </h4>
          <p className="mt-2 text-sm text-[#4E3E4A] leading-relaxed">
            {activeStage.objective}
          </p>

          <div className="mt-5">
            <p className="text-xs font-semibold text-[#231921]">Metrik yang Dipantau:</p>
            <ul className="mt-2.5 space-y-2">
              {activeStage.metricsChecked.map((metric) => (
                <li key={metric} className="flex items-start gap-2.5 text-sm text-[#3D2F39]">
                  <CheckCircle2
                    className="h-4 w-4 mt-0.5 text-[#BE185D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-[#F5D0E3] bg-white p-4">
            <p className="text-xs font-medium text-[#6B5866]">Tindakan Evaluasi</p>
            <p className="mt-1 text-sm font-medium text-[#231921] leading-relaxed">
              {activeStage.actionTaken}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Engagement Evaluation Simulator */}
      <div className="mt-10 rounded-2xl border border-[#F5D0E3] bg-[#FFF7FA] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F0C8DC] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#BE185D]">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              <span>Simulasi Praktik Evaluasi Konten</span>
            </div>
            <h4 className="mt-1 text-base sm:text-lg font-bold text-[#231921]">
              Uji Perhitungan Engagement Rate &amp; Diagnosis Performa
            </h4>
          </div>

          {/* Preset Case Buttons */}
          <div className="flex flex-wrap gap-2">
            {CASE_PRESETS.map((preset) => {
              const isSelected = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    isSelected
                      ? 'bg-[#BE185D] text-white'
                      : 'bg-white border border-[#EBC2D6] text-[#3D2F39] hover:bg-[#FCE7F3]'
                  }`}
                >
                  {preset.label.split(':')[0]}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-xs text-[#6B5866]">
          Studi Kasus Aktif: <strong className="text-[#231921]">{activePreset.label}</strong> ·{' '}
          {activePreset.format}
        </p>

        {/* Numeric Inputs + Live Calculated Result */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Editable Metrics */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { id: 'reach', label: 'Jangkauan (Reach)', val: reach, setter: setReach, min: 1 },
              { id: 'likes', label: 'Suka (Likes)', val: likes, setter: setLikes, min: 0 },
              { id: 'comments', label: 'Komentar', val: comments, setter: setComments, min: 0 },
              { id: 'saves', label: 'Simpan (Saves)', val: saves, setter: setSaves, min: 0 },
              { id: 'shares', label: 'Bagikan (Shares)', val: shares, setter: setShares, min: 0 },
            ].map((field) => (
              <label
                key={field.id}
                htmlFor={`metric-${field.id}`}
                className="block rounded-xl border border-[#F5D0E3] bg-white p-3"
              >
                <span className="block text-[11px] font-medium text-[#6B5866]">
                  {field.label}
                </span>
                <input
                  id={`metric-${field.id}`}
                  type="number"
                  min={field.min}
                  value={field.val}
                  onChange={(e) => {
                    const parsed = Number(e.target.value);
                    field.setter(Number.isNaN(parsed) ? field.min : Math.max(field.min, parsed));
                  }}
                  className="mt-1 w-full bg-transparent font-mono text-base font-semibold text-[#231921] tabular-nums focus:outline-none"
                />
              </label>
            ))}

            <div className="rounded-xl border border-[#F5D0E3] bg-white p-3">
              <span className="block text-[11px] font-medium text-[#6B5866]">
                Total Interaksi
              </span>
              <p className="mt-1 font-mono text-base font-semibold text-[#BE185D] tabular-nums">
                {totalInteractions.toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          {/* Live Diagnosis Output */}
          <div className="lg:col-span-5 rounded-xl border border-[#F5D0E3] bg-white p-5">
            <div className="grid grid-cols-2 gap-4 border-b border-[#F5D0E3] pb-4">
              <div>
                <p className="text-xs text-[#6B5866]">Engagement Rate (ERR)</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#BE185D] tabular-nums">
                  {engagementRate.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B5866]">Rasio Simpan &amp; Bagikan</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#231921] tabular-nums">
                  {highIntentRate.toFixed(2)}%
                </p>
              </div>
            </div>

            <div className={`mt-4 rounded-lg border px-3 py-2 text-xs font-semibold ${evaluationVerdict.tone}`}>
              {evaluationVerdict.status}
            </div>

            <p className="mt-3 text-xs sm:text-sm text-[#4E3E4A] leading-relaxed">
              {evaluationVerdict.recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
