import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import type { SiteContent } from '../types/cms.ts';

interface SiteHeaderProps {
  content: SiteContent;
  onOpenAdmin: () => void;
}

export function SiteHeader({ content, onOpenAdmin }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: '사업안내', href: '#overview' },
    { label: '특장점', href: '#benefits' },
    { label: '세대안내', href: '#units' },
    { label: '소식·공고', href: '#posts' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display-kr text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ color: 'var(--cc-accent)' }}
        >
          {content.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--cc-accent)] hover:text-slate-950 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenAdmin}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--cc-accent)] hover:text-slate-950 transition-colors cursor-pointer"
          >
            관리자
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--cc-accent)',
              borderRadius: 'var(--cc-radius)',
            }}
          >
            <Phone className="w-3.5 h-3.5" />
            <span className="tabular-nums">{content.phoneNumber}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-700 hover:bg-slate-100 transition-colors"
            style={{ borderRadius: 'var(--cc-radius)' }}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              style={{ borderRadius: 'var(--cc-radius)' }}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            style={{ borderRadius: 'var(--cc-radius)' }}
          >
            관리자 대시보드
          </button>
        </div>
      )}
    </header>
  );
}
