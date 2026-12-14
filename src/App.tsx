import { useEffect, useState } from 'react';
import { AdSenseSlot } from './components/AdSenseSlot.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { LocationAndUnits } from './components/LocationAndUnits.tsx';
import { OverviewAndBenefits } from './components/OverviewAndBenefits.tsx';
import { PostsAndInquirySection } from './components/PostsAndInquirySection.tsx';
import { SiteFooter } from './components/SiteFooter.tsx';
import { SiteHeader } from './components/SiteHeader.tsx';
import { ThemeHeadSync } from './components/ThemeHeadSync.tsx';
import { DEFAULT_CMS_STORE } from './data/defaultCmsData.ts';
import type { CmsStore } from './types/cms.ts';

export default function App() {
  const [store, setStore] = useState<CmsStore>(DEFAULT_CMS_STORE);
  const [isAdminView, setIsAdminView] = useState<boolean>(
    () => window.location.hash === '#admin'
  );
  const [preselectedUnit, setPreselectedUnit] = useState<string>('');

  useEffect(() => {
    let active = true;
    fetch('/api/cms')
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as Partial<CmsStore>;
        if (!active) return;
        setStore((prev) => ({
          ...prev,
          theme: data.theme || prev.theme,
          content: data.content || prev.content,
          seo: data.seo || prev.seo,
          posts: data.posts || prev.posts,
          updatedAt: data.updatedAt || prev.updatedAt,
        }));
      })
      .catch(() => {
        // Keep default sample data if server fetch fails temporarily
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setIsAdminView(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenAdmin = () => {
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleExitAdmin = () => {
    setIsAdminView(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectUnitForInquiry = (unitName: string) => {
    setPreselectedUnit(unitName);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePostViewed = (postId: string, views: number) => {
    setStore((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, views } : p)),
    }));
  };

  if (isAdminView) {
    return (
      <>
        <ThemeHeadSync theme={store.theme} seo={store.seo} />
        <AdminDashboard
          initialStore={store}
          onStoreChange={setStore}
          onExit={handleExitAdmin}
        />
      </>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: 'var(--cc-bg)',
        color: 'var(--cc-text)',
      }}
    >
      <ThemeHeadSync theme={store.theme} seo={store.seo} />
      <SiteHeader content={store.content} onOpenAdmin={handleOpenAdmin} />
      <main className="flex-1">
        <HeroSection content={store.content} />
        <OverviewAndBenefits content={store.content} />
        <AdSenseSlot seo={store.seo} slotId="1000000001" />
        <LocationAndUnits
          content={store.content}
          onSelectUnitForInquiry={handleSelectUnitForInquiry}
        />
        <PostsAndInquirySection
          content={store.content}
          posts={store.posts}
          preselectedUnit={preselectedUnit}
          onPostViewed={handlePostViewed}
        />
        <AdSenseSlot seo={store.seo} slotId="1000000002" />
      </main>
      <SiteFooter content={store.content} onOpenAdmin={handleOpenAdmin} />
    </div>
  );
}
