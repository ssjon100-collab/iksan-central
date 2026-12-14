import { ArrowDownRight, Phone } from 'lucide-react';
import type { SiteContent } from '../types/cms.ts';
import { SafeImage } from './SafeImage.tsx';

interface HeroSectionProps {
  content: SiteContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const headlineLines = content.hero.headline.split('\n');

  return (
    <section id="top" className="border-b border-slate-200" style={{ backgroundColor: 'var(--cc-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typography & CTA Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 tracking-wide mb-5">
                {content.brandSubtitle}
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span style={{ color: 'var(--cc-accent)' }}>{content.hero.kicker}</span>
              </p>

              <h1
                className="font-display-kr font-bold tracking-tight text-slate-950 leading-[1.24] mb-6"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                {headlineLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-6">
                {content.hero.subheadline}
              </p>

              <div
                className="mb-7 px-5 py-3.5 border border-emerald-900/15 flex flex-wrap items-baseline justify-between gap-2 max-w-xl"
                style={{
                  backgroundColor: 'var(--cc-accent-tint)',
                  borderRadius: 'var(--cc-radius)',
                }}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-semibold text-slate-600">핵심 금융 혜택</span>
                  <span
                    className="font-display-kr text-lg sm:text-xl font-bold tracking-tight tabular-nums"
                    style={{ color: 'var(--cc-accent)' }}
                  >
                    보증금 대출 최대 90%
                  </span>
                </div>
                <span className="text-xs text-slate-600">초기 입주 자금 부담 최소화</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#inquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: 'var(--cc-accent)',
                    borderRadius: 'var(--cc-radius)',
                  }}
                >
                  <span>{content.hero.primaryCtaLabel}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="#units"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium text-slate-800 border border-slate-300 bg-white hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  {content.hero.secondaryCtaLabel}
                </a>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--cc-accent)' }} />
                <span>분양 및 입주 대표문의</span>
                <a
                  href={`tel:${content.phoneNumber}`}
                  className="font-mono-num text-base font-bold text-slate-950 hover:underline"
                >
                  {content.phoneNumber}
                </a>
              </div>
              <span className="text-xs sm:text-sm text-slate-500">{content.modelHouseAddress}</span>
            </div>
          </div>

          {/* Right Architectural Visual Column */}
          <div className="lg:col-span-6">
            <div
              className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden border border-slate-200"
              style={{ borderRadius: 'var(--cc-radius)' }}
            >
              <SafeImage
                src={content.hero.heroImageUrl}
                alt={`${content.brandName} 단지 전경`}
                fallbackLabel={content.brandName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 text-white">
                <p className="text-xs font-medium tracking-wide text-white/85">
                  {content.siteAddress}
                </p>
                <p className="text-sm sm:text-base font-semibold mt-1">
                  시행 {content.developerName} · 시공 {content.constructorName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Metrics Strip */}
        <div
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
          style={{
            backgroundColor: 'var(--cc-surface)',
            borderRadius: 'var(--cc-radius)',
          }}
        >
          {content.keyMetrics.map((metric) => (
            <div key={metric.id} className="p-6 sm:p-7">
              <p className="text-xs font-medium text-slate-500 mb-2">{metric.label}</p>
              <p
                className="font-display-kr text-2xl sm:text-3xl font-bold tracking-tight tabular-nums mb-1.5"
                style={{ color: 'var(--cc-accent)' }}
              >
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-600">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
