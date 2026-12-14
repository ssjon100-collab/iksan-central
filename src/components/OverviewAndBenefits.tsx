import { Phone } from 'lucide-react';
import type { SiteContent } from '../types/cms.ts';
import { SafeImage } from './SafeImage.tsx';

interface OverviewAndBenefitsProps {
  content: SiteContent;
}

export function OverviewAndBenefits({ content }: OverviewAndBenefitsProps) {
  return (
    <>
      {/* Section 01: Business Overview */}
      <section id="overview" className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
              {content.overview.sectionKicker}
            </p>
            <h2
              className="font-display-kr text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight leading-snug mb-4"
              style={{ textWrap: 'balance' }}
            >
              {content.overview.sectionTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {content.overview.sectionDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div
                className="h-full min-h-[280px] sm:min-h-[360px] overflow-hidden border border-slate-200"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <SafeImage
                  src={content.overview.aerialImageUrl}
                  alt={`${content.brandName} 조감도 및 공원 전경`}
                  fallbackLabel="단지 조감도"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div
                className="border border-slate-200 bg-white overflow-hidden"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <dl className="divide-y divide-slate-200">
                  {content.overview.rows.map((row) => (
                    <div
                      key={row.id}
                      className="grid grid-cols-1 sm:grid-cols-12 px-5 py-4 gap-1 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-4 text-xs sm:text-sm font-semibold text-slate-500">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-sm sm:text-base font-medium text-slate-900">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div
                className="mt-6 p-5 border border-slate-200 flex flex-wrap items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--cc-accent-tint)',
                  borderRadius: 'var(--cc-radius)',
                }}
              >
                <div>
                  <p className="text-xs font-semibold" style={{ color: 'var(--cc-accent)' }}>
                    모델하우스 및 잔여세대 우선 상담
                  </p>
                  <p className="text-sm text-slate-700 mt-0.5">
                    전문 상담사가 타입별 보증금 및 입주 절차를 안내해 드립니다.
                  </p>
                </div>
                <a
                  href={`tel:${content.phoneNumber}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--cc-accent)',
                    borderRadius: 'var(--cc-radius)',
                  }}
                >
                  <Phone className="w-4 h-4" />
                  <span className="tabular-nums">{content.phoneNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: 6 Key Public-Supported Rental Benefits */}
      <section
        id="benefits"
        className="py-20 lg:py-28 border-b border-slate-200"
        style={{ backgroundColor: 'var(--cc-surface)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
                {content.benefits.sectionKicker}
              </p>
              <h2
                className="font-display-kr text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight leading-snug"
                style={{ textWrap: 'balance' }}
              >
                {content.benefits.sectionTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              {content.benefits.sectionDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.benefits.items.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-slate-300 transition-colors"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-5">
                    <span
                      className="font-mono-num text-xl font-bold tracking-tight"
                      style={{ color: 'var(--cc-accent)' }}
                    >
                      {item.number}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {item.highlight}
                    </span>
                  </div>
                  <h3 className="font-display-kr text-lg sm:text-xl font-bold text-slate-950 mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
