import { useState } from 'react';
import { Check, Lock, Share2 } from 'lucide-react';
import type { SiteContent } from '../types/cms.ts';

interface SiteFooterProps {
  content: SiteContent;
  onOpenAdmin: () => void;
}

export function SiteFooter({ content, onOpenAdmin }: SiteFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <footer className="bg-white text-slate-700 py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-slate-200">
          <div className="lg:col-span-5">
            <p
              className="font-display-kr text-xl font-bold tracking-tight mb-2"
              style={{ color: 'var(--cc-accent)' }}
            >
              {content.brandName}
            </p>
            <p className="text-sm text-slate-600 mb-4">{content.brandSubtitle}</p>
            <div className="space-y-1 text-xs sm:text-sm text-slate-500">
              <p>현장 위치: {content.siteAddress}</p>
              <p>홍보관: {content.modelHouseAddress}</p>
              <p>
                시행: {content.developerName} · 시공: {content.constructorName}
              </p>
              <p>사이트운영자 : 김승식</p>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-slate-500 mb-2">분양 및 입주 대표문의</p>
            <a
              href={`tel:${content.phoneNumber}`}
              className="font-mono-num text-2xl sm:text-3xl font-bold text-slate-950 hover:underline block mb-4"
            >
              {content.phoneNumber}
            </a>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
              <a href="#overview" className="hover:text-slate-950">
                사업안내
              </a>
              <a href="#benefits" className="hover:text-slate-950">
                특장점
              </a>
              <a href="#units" className="hover:text-slate-950">
                세대안내
              </a>
              <a href="#posts" className="hover:text-slate-950">
                소식·공고
              </a>
              <a href="#inquiry" className="hover:text-slate-950">
                관심고객등록
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
              {content.socialLinks.kakaoUrl && (
                <a
                  href={content.socialLinks.kakaoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 border border-slate-200 hover:border-slate-400 hover:text-slate-950 transition-colors"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  카카오톡
                </a>
              )}
              {content.socialLinks.naverBlogUrl && (
                <a
                  href={content.socialLinks.naverBlogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 border border-slate-200 hover:border-slate-400 hover:text-slate-950 transition-colors"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  네이버 블로그
                </a>
              )}
              {content.socialLinks.youtubeUrl && (
                <a
                  href={content.socialLinks.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 border border-slate-200 hover:border-slate-400 hover:text-slate-950 transition-colors"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  유튜브
                </a>
              )}
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-slate-400 hover:text-slate-950 transition-colors cursor-pointer"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
                <span>{copied ? '링크 복사됨' : 'URL 공유'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-950 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>관리자 대시보드</span>
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 leading-relaxed">
          <p className="max-w-4xl">{content.footerNotice}</p>
          <p className="shrink-0 tabular-nums">
            © {new Date().getFullYear()} {content.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
