import { useEffect } from 'react';
import type { SeoConfig, ThemeConfig } from '../types/cms.ts';

interface ThemeHeadSyncProps {
  theme: ThemeConfig;
  seo: SeoConfig;
}

const FONT_DISPLAY_MAP: Record<ThemeConfig['fontPreset'], string> = {
  'noto-serif': '"Noto Serif KR", Georgia, serif',
  'gowun-batang': '"Gowun Batang", Georgia, serif',
  'modern-sans': '"Plus Jakarta Sans", "Noto Sans KR", sans-serif',
};

const RADIUS_MAP: Record<ThemeConfig['radiusPreset'], string> = {
  sharp: '2px',
  refined: '8px',
  soft: '14px',
};

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function ThemeHeadSync({ theme, seo }: ThemeHeadSyncProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--cc-accent', theme.accentColor);
    root.style.setProperty('--cc-accent-hover', theme.accentHoverColor);
    root.style.setProperty('--cc-accent-tint', theme.accentTintColor);
    root.style.setProperty('--cc-bg', theme.backgroundColor);
    root.style.setProperty('--cc-surface', theme.surfaceColor);
    root.style.setProperty('--cc-text', theme.textColor);
    root.style.setProperty('--cc-font-display', FONT_DISPLAY_MAP[theme.fontPreset]);
    root.style.setProperty('--cc-radius', RADIUS_MAP[theme.radiusPreset]);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = 'ko';
    document.title = seo.siteTitle;
    upsertMeta('name', 'description', seo.metaDescription);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'google-site-verification', seo.googleSiteVerification);
    upsertMeta('name', 'naver-site-verification', seo.naverSiteVerification);
    upsertMeta('name', 'google-adsense-account', seo.adsenseClientId);

    upsertMeta('property', 'og:title', seo.siteTitle);
    upsertMeta('property', 'og:description', seo.metaDescription);
    upsertMeta('property', 'og:image', seo.ogImageUrl);
    upsertMeta('property', 'og:url', window.location.origin + window.location.pathname);

    upsertMeta('name', 'twitter:title', seo.siteTitle);
    upsertMeta('name', 'twitter:description', seo.metaDescription);
    upsertMeta('name', 'twitter:image', seo.ogImageUrl);

    const adsenseScript = document.querySelector(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    ) as HTMLScriptElement | null;
    if (adsenseScript && seo.adsenseClientId) {
      const targetSrc = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(seo.adsenseClientId)}`;
      if (adsenseScript.src !== targetSrc) {
        adsenseScript.src = targetSrc;
      }
    }
  }, [seo]);

  return null;
}
