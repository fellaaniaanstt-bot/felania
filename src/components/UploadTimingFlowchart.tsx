import { ArrowDown, ArrowRight, Check, GitBranch, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { FLOWCHART_NODES } from '../data/portfolioData';

type ContentKind = 'edukatif' | 'ringan';
type AudienceSegment = 'mahasiswa' | 'profesional';

export default function UploadTimingFlowchart() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('keputusan_jenis');
  const [contentKind, setContentKind] = useState<ContentKind>('edukatif');
  const [audienceSegment, setAudienceSegment] = useState<AudienceSegment>('mahasiswa');

  const activeBranchId = contentKind === 'edukatif' ? 'jalur_mendalam' : 'jalur_ringan';

  const activePathIds = new Set<string>([
    'mulai',
    'audit',
    'keputusan_jenis',
    activeBranchId,
    'cek_kompetitor',
    'kunci_jadwal',
  ]);

  const recommendedSlot = (() => {
    if (contentKind === 'edukatif' && audienceSegment === 'mahasiswa') {
      return {
        window: '19.15 – 20.15 WIB (Senin / Rabu / Minggu)',
        reason:
          'Mahasiswa aktif membuka media sosial selepas aktivitas kampus; konten edukatif berpeluang tinggi disimpan (Save).',
      };
    }
    if (contentKind === 'edukatif' && audienceSegment === 'profesional') {
      return {
        window: '08.15 – 09.00 WIB atau 19.00 WIB (Selasa / Kamis)',
        reason:
          'Profesional muda membaca materi mendalam sebelum jam kerja atau pada waktu santai malam hari.',
      };
    }
    if (contentKind === 'ringan' && audienceSegment === 'mahasiswa') {
      return {
        window: '12.15 – 13.00 WIB atau 16.30 WIB (Selasa – Sabtu)',
        reason:
          'Menangkap momen jeda istirahat siang dan perjalanan pulang dengan durasi tonton cepat.',
      };
    }
    return {
      window: '12.00 – 12.45 WIB (Senin – Jumat)',
      reason:
        'Konten ringkas mudah dicerna di sela istirahat makan siang tanpa mengganggu jam fokus kerja.',
    };
  })();

  const activeNode = FLOWCHART_NODES[selectedNodeId] ?? FLOWCHART_NODES.keputusan_jenis;

  const handleSelectSimulation = (kind: ContentKind, segment: AudienceSegment) => {
    setContentKind(kind);
    setAudienceSegment(segment);
    setSelectedNodeId(kind === 'edukatif' ? 'jalur_mendalam' : 'jalur_ringan');
  };

  const renderNodeButton = (nodeId: string, extraClass = '') => {
    const node = FLOWCHART_NODES[nodeId];
    const isSelected = selectedNodeId === nodeId;
    const isInPath = activePathIds.has(nodeId);
    const isDecision = node.type === 'decision';

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedNodeId(node.id)}
        className={`group relative w-full text-left rounded-xl border p-4 transition-all duration-150 min-h-[44px] ${
          isSelected
            ? 'border-[#BE185D] bg-[#FCE7F3] shadow-sm'
            : isInPath
            ? 'border-[#E89FC1] bg-[#FFF5F8] hover:border-[#BE185D]'
            : 'border-[#E9DCE3] bg-white opacity-70 hover:opacity-100 hover:border-[#D9A7C0]'
        } ${extraClass}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium text-[#BE185D] tabular-nums">
            {isDecision ? `${node.stepNumber} · Keputusan` : node.stepNumber}
          </span>
          {isInPath && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9D174D]">
              <Check className="h-3 w-3" aria-hidden="true" />
              Jalur Aktif
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm font-semibold text-[#231921] leading-snug">
          {node.shortLabel}
        </p>
        <p className="mt-1 text-xs text-[#5E4E5A] line-clamp-2 leading-relaxed">
          {node.output}
        </p>
      </button>
    );
  };

  return (
    <div className="rounded-2xl border border-[#F5D0E3] bg-white p-5 sm:p-8">
      {/* Module Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#F5D0E3] pb-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
            Karya 01 · Alur Keputusan Strategis
          </p>
          <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#231921]">
            Flowchart Proses Penentuan Waktu Unggah
          </h3>
          <p className="mt-2 text-sm text-[#5E4E5A] leading-relaxed">
            Diagram alir interaktif untuk menentukan jam publikasi terbaik berdasarkan jenis materi
            dan pola aktivitas audiens. Klik setiap simpul atau ubah simulasi di bawah ini.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setContentKind('edukatif');
            setAudienceSegment('mahasiswa');
            setSelectedNodeId('keputusan_jenis');
          }}
          className="inline-flex items-center justify-center gap-1.5 self-start lg:self-auto rounded-lg border border-[#EBC2D6] bg-[#FFF7FA] px-3.5 py-2 text-xs font-medium text-[#231921] hover:bg-[#FCE7F3] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
          Reset Simulasi
        </button>
      </div>

      {/* Interactive Simulation Controls */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl bg-[#FFF7FA] border border-[#F5D0E3] p-4 sm:p-5">
        <div>
          <p className="text-xs font-semibold text-[#231921] mb-2">1. Pilih Jenis Konten</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectSimulation('edukatif', audienceSegment)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                contentKind === 'edukatif'
                  ? 'bg-[#BE185D] text-white'
                  : 'bg-white border border-[#EBC2D6] text-[#3D2F39] hover:bg-[#FCE7F3]'
              }`}
            >
              Edukatif / Carousel
            </button>
            <button
              type="button"
              onClick={() => handleSelectSimulation('ringan', audienceSegment)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                contentKind === 'ringan'
                  ? 'bg-[#BE185D] text-white'
                  : 'bg-white border border-[#EBC2D6] text-[#3D2F39] hover:bg-[#FCE7F3]'
              }`}
            >
              Hiburan / Video Singkat
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#231921] mb-2">2. Pilih Segmen Audiens</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectSimulation(contentKind, 'mahasiswa')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                audienceSegment === 'mahasiswa'
                  ? 'bg-[#BE185D] text-white'
                  : 'bg-white border border-[#EBC2D6] text-[#3D2F39] hover:bg-[#FCE7F3]'
              }`}
            >
              Mahasiswa &amp; Gen Z
            </button>
            <button
              type="button"
              onClick={() => handleSelectSimulation(contentKind, 'profesional')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                audienceSegment === 'profesional'
                  ? 'bg-[#BE185D] text-white'
                  : 'bg-white border border-[#EBC2D6] text-[#3D2F39] hover:bg-[#FCE7F3]'
              }`}
            >
              Profesional Muda
            </button>
          </div>
        </div>

        {/* Live Result Banner */}
        <div className="md:col-span-2 border-t border-[#F0C8DC] pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-xs text-[#6B5866]">Rekomendasi Slot Hasil Flowchart:</p>
            <p className="font-mono text-sm font-semibold text-[#BE185D] tabular-nums mt-0.5">
              {recommendedSlot.window}
            </p>
          </div>
          <p className="text-xs text-[#4E3E4A] max-w-xl leading-relaxed">
            {recommendedSlot.reason}
          </p>
        </div>
      </div>

      {/* Flowchart Diagram + Inspector Split */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Flowchart Visual Canvas */}
        <div className="lg:col-span-7">
          {/* Step 1 & 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            {renderNodeButton('mulai')}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <ArrowDown className="h-4 w-4 text-[#BE185D] sm:hidden shrink-0" aria-hidden="true" />
              <ArrowRight className="h-4 w-4 text-[#BE185D] hidden sm:block shrink-0" aria-hidden="true" />
              {renderNodeButton('audit')}
            </div>
          </div>

          {/* Connector down to Decision Node */}
          <div className="flex justify-center py-2.5">
            <ArrowDown className="h-5 w-5 text-[#BE185D]" aria-hidden="true" />
          </div>

          {/* Step 3: Decision Node */}
          <div className="mx-auto max-w-md">
            {renderNodeButton('keputusan_jenis', 'ring-1 ring-[#F5D0E3]')}
          </div>

          {/* Branching Connectors */}
          <div className="grid grid-cols-2 gap-4 py-2.5 px-4 sm:px-10">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#6B5866]">
                <GitBranch className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                <span>Ya · Materi Mendalam</span>
              </div>
              <ArrowDown
                className={`h-4 w-4 mt-1 ${
                  contentKind === 'edukatif' ? 'text-[#BE185D]' : 'text-[#D8C4CE]'
                }`}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#6B5866]">
                <GitBranch className="h-3.5 w-3.5 text-[#BE185D]" aria-hidden="true" />
                <span>Tidak · Konten Ringkas</span>
              </div>
              <ArrowDown
                className={`h-4 w-4 mt-1 ${
                  contentKind === 'ringan' ? 'text-[#BE185D]' : 'text-[#D8C4CE]'
                }`}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Step 4A & 4B Branches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {renderNodeButton('jalur_mendalam')}
            {renderNodeButton('jalur_ringan')}
          </div>

          {/* Connector down to Validation & End */}
          <div className="flex justify-center py-2.5">
            <ArrowDown className="h-5 w-5 text-[#BE185D]" aria-hidden="true" />
          </div>

          {/* Step 5 & 6 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            {renderNodeButton('cek_kompetitor')}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <ArrowDown className="h-4 w-4 text-[#BE185D] sm:hidden shrink-0" aria-hidden="true" />
              <ArrowRight className="h-4 w-4 text-[#BE185D] hidden sm:block shrink-0" aria-hidden="true" />
              {renderNodeButton('kunci_jadwal')}
            </div>
          </div>
        </div>

        {/* Interactive Node Inspector Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-[#F5D0E3] bg-[#FFF9FB] p-6">
          <div className="flex items-center justify-between gap-2 border-b border-[#F5D0E3] pb-3">
            <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
              Detail Simpul {activeNode.stepNumber}
            </span>
            <span className="text-xs text-[#6B5866]">
              {activePathIds.has(activeNode.id) ? 'Termasuk Jalur Simulasi' : 'Jalur Alternatif'}
            </span>
          </div>

          <h4 className="mt-4 text-lg font-bold text-[#231921]">{activeNode.title}</h4>
          <p className="mt-2.5 text-sm text-[#4E3E4A] leading-relaxed">
            {activeNode.description}
          </p>

          <div className="mt-5">
            <p className="text-xs font-semibold text-[#231921]">Parameter yang Diperiksa:</p>
            <ul className="mt-2 space-y-2">
              {activeNode.parameters.map((param) => (
                <li key={param} className="flex items-start gap-2 text-xs sm:text-sm text-[#3D2F39]">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#BE185D] shrink-0" aria-hidden="true" />
                  <span>{param}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 rounded-xl border border-[#F5D0E3] bg-white p-4">
            <p className="text-xs font-medium text-[#6B5866]">Keluaran Tahap Ini</p>
            <p className="mt-1 text-sm font-semibold text-[#231921]">{activeNode.output}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
