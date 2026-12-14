import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { SiteContent } from '../types/cms.ts';
import { SafeImage } from './SafeImage.tsx';

interface LocationAndUnitsProps {
  content: SiteContent;
  onSelectUnitForInquiry: (unitName: string) => void;
}

export function LocationAndUnits({ content, onSelectUnitForInquiry }: LocationAndUnitsProps) {
  const [selectedUnitId, setSelectedUnitId] = useState<string>(content.unitTypes[0]?.id || '84A');
  const [viewMode, setViewMode] = useState<'interior' | 'floorplan'>('interior');

  const activeUnit =
    content.unitTypes.find((u) => u.id === selectedUnitId) || content.unitTypes[0];

  return (
    <>
      {/* Section 03: Location & Community */}
      <section id="location" className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
                  {content.location.sectionKicker}
                </p>
                <h2
                  className="font-display-kr text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-snug mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  {content.location.sectionTitle}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {content.location.sectionDescription}
                </p>
              </div>

              <div
                className="overflow-hidden border border-slate-200 aspect-[4/3]"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <SafeImage
                  src={content.location.imageUrl}
                  alt="익산 센트럴카운티 입주민 커뮤니티 및 녹지 환경"
                  fallbackLabel="커뮤니티 라운지"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div
                className="border border-slate-200 divide-y divide-slate-200 h-full flex flex-col justify-between"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                {content.location.points.map((point, index) => (
                  <div key={point.id} className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4">
                    <span
                      className="font-mono-num text-sm font-semibold shrink-0 pt-0.5"
                      style={{ color: 'var(--cc-accent)' }}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">
                        {point.category}
                      </p>
                      <h3 className="text-lg font-bold text-slate-950 mb-1.5">
                        {point.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Interactive Unit Type & Floor Plan Explorer */}
      <section
        id="units"
        className="py-20 lg:py-28 border-b border-slate-200"
        style={{ backgroundColor: 'var(--cc-surface)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
                04. 세대 평면 및 인테리어 안내
              </p>
              <h2
                className="font-display-kr text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                라이프스타일에 맞춘 중소형 혁신 평면
              </h2>
            </div>

            {/* Interactive Unit Type Segmented Control */}
            <div
              role="tablist"
              aria-label="주택형 선택"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200"
              style={{ borderRadius: 'var(--cc-radius)' }}
            >
              {content.unitTypes.map((unit) => {
                const isSelected = unit.id === activeUnit?.id;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedUnitId(unit.id)}
                    className={`px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                    }`}
                    style={{
                      backgroundColor: isSelected ? 'var(--cc-accent)' : 'transparent',
                      borderRadius: 'calc(var(--cc-radius) - 2px)',
                    }}
                  >
                    {unit.name}
                  </button>
                );
              })}
            </div>
          </div>

          {activeUnit && (
            <div
              className="bg-white border border-slate-200 overflow-hidden"
              style={{ borderRadius: 'var(--cc-radius)' }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Visual Frame with Interior / Floorplan Switch */}
                <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
                    <span className="text-xs sm:text-sm font-medium text-slate-600">
                      {activeUnit.name} · {activeUnit.pyeongLabel}
                    </span>
                    <div className="inline-flex items-center gap-1 p-1 bg-slate-100" style={{ borderRadius: 'var(--cc-radius)' }}>
                      <button
                        type="button"
                        onClick={() => setViewMode('interior')}
                        className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          viewMode === 'interior'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        style={{ borderRadius: 'calc(var(--cc-radius) - 2px)' }}
                      >
                        실내 인테리어
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('floorplan')}
                        className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          viewMode === 'floorplan'
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                        style={{ borderRadius: 'calc(var(--cc-radius) - 2px)' }}
                      >
                        3D 아이소 평면도
                      </button>
                    </div>
                  </div>

                  <div className="relative flex-1 min-h-[280px] sm:min-h-[400px] bg-white">
                    <SafeImage
                      src={
                        viewMode === 'interior'
                          ? activeUnit.interiorImageUrl
                          : activeUnit.floorPlanImageUrl
                      }
                      alt={`${activeUnit.name} ${viewMode === 'interior' ? '인테리어' : '평면도'}`}
                      fallbackLabel={`${activeUnit.name} 안내 이미지`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Right Specs & Highlights Column */}
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-display-kr text-2xl sm:text-3xl font-bold text-slate-950">
                        {activeUnit.name}
                      </h3>
                      <span
                        className="font-mono-num text-sm font-semibold"
                        style={{ color: 'var(--cc-accent)' }}
                      >
                        {activeUnit.supplyCount}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mb-6">
                      {activeUnit.structure}
                    </p>

                    <div className="grid grid-cols-2 border border-slate-200 divide-x divide-slate-200 mb-6" style={{ borderRadius: 'var(--cc-radius)' }}>
                      <div className="p-4">
                        <p className="text-xs text-slate-500 mb-1">전용면적</p>
                        <p className="font-mono-num text-lg font-bold text-slate-950">
                          {activeUnit.exclusiveArea}
                        </p>
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-slate-500 mb-1">공급면적</p>
                        <p className="font-mono-num text-lg font-bold text-slate-950">
                          {activeUnit.supplyArea}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {activeUnit.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {activeUnit.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--cc-accent)' }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectUnitForInquiry(activeUnit.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--cc-accent)',
                      borderRadius: 'var(--cc-radius)',
                    }}
                  >
                    <span>{activeUnit.name} 잔여세대 및 임대조건 상담하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
