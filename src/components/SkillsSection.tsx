import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_DATA, SkillItem } from '../data/portfolioData';

export default function SkillsSection() {
  const [activeSkillId, setActiveSkillId] = useState<SkillItem['id']>('analisis');

  const activeSkill =
    SKILLS_DATA.find((item) => item.id === activeSkillId) ?? SKILLS_DATA[0];

  return (
    <section id="keahlian" className="bg-white border-b border-[#F5D0E3]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#BE185D]">
            Keahlian Inti
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#231921]">
            Tiga pilar kerja komunikasi digital dari hulu ke hilir.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5E4E5A] leading-relaxed">
            Pilih masing-masing keahlian di bawah ini untuk melihat fokus analisis, metode kerja,
            serta luaran strategis yang diterapkan dalam setiap proyek.
          </p>
        </div>

        {/* Interactive Skill Selector + Detail Workbench */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: 3 Interactive Pillar Tabs */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Daftar Keahlian">
            {SKILLS_DATA.map((skill) => {
              const isActive = skill.id === activeSkillId;
              return (
                <button
                  key={skill.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSkillId(skill.id)}
                  className={`w-full text-left rounded-xl border p-5 transition-all duration-150 min-h-[44px] ${
                    isActive
                      ? 'border-[#BE185D] bg-[#FFF5F8]'
                      : 'border-[#F0D9E5] bg-white hover:bg-[#FFF9FB] hover:border-[#E5B8CE]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
                        {skill.number}
                      </span>
                      <h3 className="mt-1 text-base sm:text-lg font-semibold text-[#231921]">
                        {skill.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#5E4E5A]">
                        {skill.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 mt-1 shrink-0 transition-transform duration-150 ${
                        isActive ? 'text-[#BE185D] translate-x-0.5' : 'text-[#9C8695]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Skill Detail Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl border border-[#F5D0E3] bg-[#FFF9FB] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5D0E3] pb-4">
              <span className="font-mono text-xs font-medium text-[#BE185D] tabular-nums">
                Keahlian {activeSkill.number}
              </span>
              <span className="text-xs font-medium text-[#6B5866]">
                {activeSkill.deliverable}
              </span>
            </div>

            <h3 className="mt-5 text-xl sm:text-2xl font-bold text-[#231921]">
              {activeSkill.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-[#4E3E4A] leading-relaxed">
              {activeSkill.summary}
            </p>

            {/* Focus Points */}
            <ul className="mt-6 space-y-3">
              {activeSkill.focusPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#3D2F39]">
                  <CheckCircle2
                    className="h-4 w-4 mt-0.5 text-[#BE185D] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            {/* 3 Parameter Cells */}
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#F5D0E3] pt-6">
              {activeSkill.parameters.map((param) => (
                <div key={param.label} className="rounded-lg bg-white border border-[#F5D0E3] p-3.5">
                  <dt className="text-xs text-[#6B5866]">{param.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#231921]">{param.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
