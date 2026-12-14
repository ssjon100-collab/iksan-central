import { useEffect } from 'react';
import type { SeoConfig } from '../types/cms.ts';

interface AdSenseSlotProps {
  seo: SeoConfig;
  slotId?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSenseSlot({ seo, slotId = '0000000000' }: AdSenseSlotProps) {
  const isConfigured =
    seo.enableAdSenseSlots &&
    seo.adsenseClientId.startsWith('ca-pub-') &&
    seo.adsenseClientId !== 'ca-pub-0000000000000000';

  useEffect(() => {
    if (!isConfigured) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script blocked or not yet loaded
    }
  }, [isConfigured, seo.adsenseClientId]);

  if (!seo.enableAdSenseSlots) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
      <div className="border border-slate-200 bg-slate-50/70 p-4 text-center" style={{ borderRadius: 'var(--cc-radius)' }}>
        <p className="text-[11px] text-slate-400 mb-2 tracking-wide">ADVERTISEMENT</p>
        {isConfigured ? (
          <ins
            className="adsbygoogle block"
            style={{ display: 'block' }}
            data-ad-client={seo.adsenseClientId}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <div className="py-5 text-xs text-slate-500">
            Google AdSense 광고 슬롯이 활성화되었습니다. 관리자 대시보드의 SEO 설정에서 실제 게시자 ID(ca-pub-...)를 입력하면 광고가 송출됩니다.
          </div>
        )}
      </div>
    </div>
  );
}
