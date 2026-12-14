import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutTemplate,
  Lock,
  LogOut,
  Palette,
  Pin,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Users,
} from 'lucide-react';
import type {
  CmsStore,
  CustomerInquiry,
  FontPreset,
  InquiryStatus,
  PostCategory,
  PostItem,
  RadiusPreset,
  SeoConfig,
  SiteContent,
  ThemeConfig,
} from '../types/cms.ts';
import { SafeImage } from './SafeImage.tsx';

interface AdminDashboardProps {
  initialStore: CmsStore;
  onStoreChange: (nextStore: CmsStore) => void;
  onExit: () => void;
}

type AdminTab = 'posts' | 'content' | 'theme' | 'seo' | 'inquiries';
type ContentSubTab = 'basic' | 'hero' | 'overview' | 'benefits' | 'location' | 'units';

const BUILTIN_IMAGES = [
  { label: '단지 전경 (골든아워)', url: '/src/assets/images/hero_central_county_1797212374820.jpg' },
  { label: '조감도 & 중앙공원', url: '/src/assets/images/aerial_park_view_1797212375676.jpg' },
  { label: '84㎡ 인테리어 거실', url: '/src/assets/images/interior_living_84a_1797212374454.jpg' },
  { label: '59㎡ 인테리어 거실', url: '/src/assets/images/interior_living_59_1797212376552.jpg' },
  { label: '커뮤니티 북라운지', url: '/src/assets/images/community_fitness_lounge_1797212376833.jpg' },
  { label: '3D 아이소 평면도', url: '/src/assets/images/floorplan_isometric_84a_1797212376083.jpg' },
];

const THEME_PRESETS: Array<{
  name: string;
  accentColor: string;
  accentHoverColor: string;
  accentTintColor: string;
  backgroundColor: string;
  surfaceColor: string;
}> = [
  {
    name: '포레스트 딥그린 (기본)',
    accentColor: '#14532D',
    accentHoverColor: '#166534',
    accentTintColor: '#F0FDF4',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F8FAF9',
  },
  {
    name: '에메랄드 모던 그린',
    accentColor: '#15803D',
    accentHoverColor: '#166534',
    accentTintColor: '#ECFDF5',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F7FAF8',
  },
  {
    name: '세이지 보태니컬',
    accentColor: '#2F5D50',
    accentHoverColor: '#244A3F',
    accentTintColor: '#F2F7F5',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F9FAF9',
  },
  {
    name: '제이드 럭셔리 그린',
    accentColor: '#065F46',
    accentHoverColor: '#047857',
    accentTintColor: '#ECFDF5',
    backgroundColor: '#FFFFFF',
    surfaceColor: '#F6F9F8',
  },
];

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  token: string;
}

function ImageField({ label, value, onChange, token }: ImageFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch('/api/admin/upload-image', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            dataUrl: reader.result,
            filename: file.name,
          }),
        });
        if (!res.ok) {
          const errData = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(errData.error || '업로드 실패');
        }
        const data = (await res.json()) as { url: string };
        onChange(data.url);
      } catch (err) {
        setUploadError(err instanceof Error ? err.message : '이미지 업로드 오류');
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-24 h-16 shrink-0 border border-slate-200 overflow-hidden bg-slate-50 rounded-md">
          <SafeImage src={value} alt={label} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="이미지 URL 또는 경로 입력"
            className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white text-slate-900 focus:outline-none focus:border-emerald-700"
          />
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md cursor-pointer">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{uploading ? '업로드 중...' : '내 파일 업로드'}</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-md bg-white text-slate-700"
            >
              <option value="">기본 제공 이미지 선택...</option>
              {BUILTIN_IMAGES.map((img) => (
                <option key={img.url} value={img.url}>
                  {img.label}
                </option>
              ))}
            </select>
          </div>
          {uploadError && <p className="text-xs text-rose-600">{uploadError}</p>}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard({ initialStore, onStoreChange, onExit }: AdminDashboardProps) {
  const [token, setToken] = useState<string>(() => sessionStorage.getItem('cc_admin_token') || '');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [store, setStore] = useState<CmsStore>(initialStore);
  const [activeTab, setActiveTab] = useState<AdminTab>('posts');
  const [contentSubTab, setContentSubTab] = useState<ContentSubTab>('basic');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Post Editor state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postForm, setPostForm] = useState<{
    category: PostCategory;
    title: string;
    summary: string;
    content: string;
    imageUrl: string;
    publishedAt: string;
    pinned: boolean;
  }>({
    category: '공지사항',
    title: '',
    summary: '',
    content: '',
    imageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
    publishedAt: new Date().toISOString().slice(0, 10),
    pinned: false,
  });

  // Inquiry Filter state
  const [inquiryFilter, setInquiryFilter] = useState<'전체' | InquiryStatus>('전체');
  const [inquirySearch, setInquirySearch] = useState('');
  const [copiedHeadCode, setCopiedHeadCode] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetch('/api/admin/store', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401) {
          sessionStorage.removeItem('cc_admin_token');
          if (!cancelled) setToken('');
          return;
        }
        if (res.ok) {
          const fullData = (await res.json()) as CmsStore;
          if (!cancelled) {
            setStore(fullData);
            onStoreChange(fullData);
          }
        }
      })
      .catch(() => {
        // Ignore network transient error
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || '비밀번호가 일치하지 않습니다.');
      }
      const data = (await res.json()) as { token: string };
      sessionStorage.setItem('cc_admin_token', data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : '로그인 오류');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    sessionStorage.removeItem('cc_admin_token');
    setToken('');
  };

  const syncNextStore = (next: CmsStore) => {
    setStore(next);
    onStoreChange(next);
  };

  const handleSaveTheme = async (themeToSave: ThemeConfig = store.theme) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/theme', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(themeToSave),
      });
      if (res.ok) {
        const savedTheme = (await res.json()) as ThemeConfig;
        syncNextStore({ ...store, theme: savedTheme });
        showToast('테마와 색상 설정이 저장되었습니다.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveContent = async (contentToSave: SiteContent = store.content) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(contentToSave),
      });
      if (res.ok) {
        const savedContent = (await res.json()) as SiteContent;
        syncNextStore({ ...store, content: savedContent });
        showToast('웹사이트 콘텐츠가 저장되었습니다.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSeo = async (seoToSave: SeoConfig = store.seo) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/seo', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(seoToSave),
      });
      if (res.ok) {
        const savedSeo = (await res.json()) as SeoConfig;
        syncNextStore({ ...store, seo: savedSeo });
        showToast('SEO 및 애드센스 설정이 저장되었습니다.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSavePost = async (e: FormEvent) => {
    e.preventDefault();
    if (!postForm.title.trim() || !postForm.content.trim()) {
      showToast('제목과 본문을 입력해 주세요.');
      return;
    }
    setSaving(true);
    try {
      if (editingPostId) {
        const res = await fetch(`/api/admin/posts/${encodeURIComponent(editingPostId)}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(postForm),
        });
        if (res.ok) {
          const updated = (await res.json()) as PostItem;
          syncNextStore({
            ...store,
            posts: store.posts.map((p) => (p.id === updated.id ? updated : p)),
          });
          setEditingPostId(null);
          setPostForm({
            category: '공지사항',
            title: '',
            summary: '',
            content: '',
            imageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
            publishedAt: new Date().toISOString().slice(0, 10),
            pinned: false,
          });
          showToast('게시글이 수정되었습니다.');
        }
      } else {
        const res = await fetch('/api/admin/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(postForm),
        });
        if (res.ok) {
          const created = (await res.json()) as PostItem;
          syncNextStore({
            ...store,
            posts: [created, ...store.posts],
          });
          setPostForm({
            category: '공지사항',
            title: '',
            summary: '',
            content: '',
            imageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
            publishedAt: new Date().toISOString().slice(0, 10),
            pinned: false,
          });
          showToast('새 게시글이 등록되었습니다.');
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    const res = await fetch(`/api/admin/posts/${encodeURIComponent(postId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      syncNextStore({
        ...store,
        posts: store.posts.filter((p) => p.id !== postId),
      });
      if (editingPostId === postId) setEditingPostId(null);
      showToast('게시글이 삭제되었습니다.');
    }
  };

  const handleInquiryStatusChange = async (id: string, status: InquiryStatus) => {
    const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = (await res.json()) as CustomerInquiry;
      syncNextStore({
        ...store,
        inquiries: store.inquiries.map((i) => (i.id === id ? updated : i)),
      });
      showToast('상담 상태가 변경되었습니다.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      syncNextStore({
        ...store,
        inquiries: store.inquiries.filter((i) => i.id !== id),
      });
      showToast('접수 내역이 삭제되었습니다.');
    }
  };

  const handleExportCsv = () => {
    const headers = ['접수일시', '성함', '연락처', '관심주택형', '방문희망일', '상태', '문의내용'];
    const rows = store.inquiries.map((inq) => [
      inq.createdAt,
      inq.name,
      inq.phone,
      inq.interestedType,
      inq.visitDate || '-',
      inq.status,
      (inq.message || '').replace(/[\r\n]+/g, ' '),
    ]);
    const csv =
      '\uFEFF' +
      [headers, ...rows]
        .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `익산센트럴카운티_관심고객_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetDefaults = async () => {
    const res = await fetch('/api/admin/reset', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const resetStore = (await res.json()) as CmsStore;
      syncNextStore(resetStore);
      showToast('콘텐츠와 테마가 기본 샘플 상태로 복원되었습니다.');
    }
  };

  const generatedHeadSnippet = `<!-- SEO & 소유권 인증 메타태그 -->
<title>${store.seo.siteTitle}</title>
<meta name="description" content="${store.seo.metaDescription}" />
<meta name="keywords" content="${store.seo.keywords}" />
<meta name="google-site-verification" content="${store.seo.googleSiteVerification}" />
<meta name="naver-site-verification" content="${store.seo.naverSiteVerification}" />
<meta name="google-adsense-account" content="${store.seo.adsenseClientId}" />
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${store.seo.adsenseClientId}" crossorigin="anonymous"></script>`;

  // Login Gate Screen
  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-semibold text-emerald-800">통합 관리자 CMS</span>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>홈으로 돌아가기</span>
            </button>
          </div>

          <div className="w-11 h-11 rounded-lg bg-emerald-900 text-white flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="font-display-kr text-2xl font-bold text-slate-950 mb-2">
            {store.content.brandName} 관리자 로그인
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            게시글 관리, 텍스트·이미지·테마 편집, SEO 및 관심고객 관리를 위해 관리자 비밀번호를 입력해 주세요.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-pw" className="block text-xs font-semibold text-slate-700 mb-1.5">
                관리자 비밀번호
              </label>
              <input
                id="admin-pw"
                type="password"
                autoFocus
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="비밀번호 입력"
                className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:border-emerald-800"
              />
            </div>

            {loginError && (
              <div role="alert" className="px-3.5 py-2.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? '인증 중...' : '관리자 대시보드 열기'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredInquiries = store.inquiries.filter((inq) => {
    const matchesStatus = inquiryFilter === '전체' || inq.status === inquiryFilter;
    const q = inquirySearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      inq.name.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q) ||
      inq.interestedType.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof FileText }> = [
    { id: 'posts', label: '게시글 작성·관리', icon: FileText },
    { id: 'content', label: '텍스트·이미지 편집', icon: LayoutTemplate },
    { id: 'theme', label: '테마·색상·폰트', icon: Palette },
    { id: 'seo', label: 'SEO·서치·애드센스', icon: Globe },
    { id: 'inquiries', label: '관심고객 접수 관리', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 shrink-0 flex flex-col justify-between">
        <div>
          <div className="px-5 py-5 border-b border-slate-200">
            <p className="text-xs font-semibold text-emerald-800 mb-1">관리자 대시보드</p>
            <h1 className="font-display-kr text-base font-bold text-slate-950 truncate">
              {store.content.brandName}
            </h1>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-slate-200 space-y-2">
          <button
            type="button"
            onClick={onExit}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>홈페이지 미리보기</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>로그아웃</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header */}
        <header className="bg-white border-b border-slate-200 px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 truncate">
            <span>CMS</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-slate-950">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {toast && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg">
                <Check className="w-3.5 h-3.5" />
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">샘플 복원</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-emerald-900 rounded-lg cursor-pointer"
            >
              <span>사이트 보기</span>
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-6xl w-full space-y-6">
          {/* TAB 1: POSTS */}
          {activeTab === 'posts' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <form
                onSubmit={handleSavePost}
                className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-950">
                    {editingPostId ? '게시글 수정' : '새 게시글 작성'}
                  </h2>
                  {editingPostId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPostId(null);
                        setPostForm({
                          category: '공지사항',
                          title: '',
                          summary: '',
                          content: '',
                          imageUrl: '/src/assets/images/hero_central_county_1797212374820.jpg',
                          publishedAt: new Date().toISOString().slice(0, 10),
                          pinned: false,
                        });
                      }}
                      className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      신규 작성으로 전환
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">카테고리</label>
                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm((p) => ({ ...p, category: e.target.value as PostCategory }))
                      }
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white"
                    >
                      <option value="공지사항">공지사항</option>
                      <option value="모집안내">모집안내</option>
                      <option value="분양뉴스">분양뉴스</option>
                      <option value="이벤트">이벤트</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">게시일</label>
                    <input
                      type="date"
                      value={postForm.publishedAt}
                      onChange={(e) => setPostForm((p) => ({ ...p, publishedAt: e.target.value }))}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">제목</label>
                  <input
                    type="text"
                    required
                    value={postForm.title}
                    onChange={(e) => setPostForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="게시글 제목 입력"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">요약 문구</label>
                  <input
                    type="text"
                    value={postForm.summary}
                    onChange={(e) => setPostForm((p) => ({ ...p, summary: e.target.value }))}
                    placeholder="목록 카드에 표시될 짧은 요약 (미입력 시 본문 자동 발췌)"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">본문 내용</label>
                  <textarea
                    rows={6}
                    required
                    value={postForm.content}
                    onChange={(e) => setPostForm((p) => ({ ...p, content: e.target.value }))}
                    placeholder="게시글 상세 내용을 작성해 주세요."
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  />
                </div>

                <ImageField
                  label="대표 이미지"
                  value={postForm.imageUrl}
                  onChange={(url) => setPostForm((p) => ({ ...p, imageUrl: url }))}
                  token={token}
                />

                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postForm.pinned}
                    onChange={(e) => setPostForm((p) => ({ ...p, pinned: e.target.checked }))}
                    className="w-4 h-4 accent-emerald-800"
                  />
                  <span>상단 고정 공지로 표시</span>
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  {editingPostId ? '게시글 수정 저장' : '새 게시글 등록'}
                </button>
              </form>

              <div className="xl:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-950">
                    등록된 게시글 <span className="font-mono-num text-emerald-800 ml-1">{store.posts.length}</span>
                  </h2>
                </div>
                <div className="divide-y divide-slate-200">
                  {store.posts.length === 0 ? (
                    <p className="p-8 text-center text-sm text-slate-500">등록된 게시글이 없습니다.</p>
                  ) : (
                    store.posts.map((post) => (
                      <div key={post.id} className="p-5 flex items-start justify-between gap-4 hover:bg-slate-50">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                            <span className="font-semibold text-emerald-800">{post.category}</span>
                            <span>·</span>
                            <span className="tabular-nums">{post.publishedAt}</span>
                            <span>·</span>
                            <span className="tabular-nums">조회 {post.views.toLocaleString()}</span>
                            {post.pinned && (
                              <>
                                <span>·</span>
                                <span className="inline-flex items-center gap-0.5 text-slate-800 font-medium">
                                  <Pin className="w-3 h-3" /> 고정
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="text-sm font-bold text-slate-950 truncate">{post.title}</h3>
                          <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">{post.summary}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPostId(post.id);
                              setPostForm({
                                category: post.category,
                                title: post.title,
                                summary: post.summary,
                                content: post.content,
                                imageUrl: post.imageUrl,
                                publishedAt: post.publishedAt,
                                pinned: post.pinned,
                              });
                            }}
                            className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-md hover:bg-slate-100 cursor-pointer"
                          >
                            수정
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePost(post.id)}
                            aria-label="게시글 삭제"
                            className="p-1.5 text-slate-500 hover:text-rose-700 border border-slate-200 rounded-md hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONTENT EDITING */}
          {activeTab === 'content' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'basic', label: '기본·연락처·소셜' },
                    { id: 'hero', label: '히어로·핵심지표' },
                    { id: 'overview', label: '사업개요' },
                    { id: 'benefits', label: '임대혜택 6' },
                    { id: 'location', label: '입지환경' },
                    { id: 'units', label: '세대안내 (84·59)' },
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setContentSubTab(sub.id as ContentSubTab)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        contentSubTab === sub.id
                          ? 'bg-emerald-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveContent()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? '저장 중...' : '콘텐츠 저장'}</span>
                </button>
              </div>

              <div className="p-6 space-y-6">
                {contentSubTab === 'basic' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">단지 브랜드명</label>
                      <input
                        type="text"
                        value={store.content.brandName}
                        onChange={(e) =>
                          setStore((s) => ({ ...s, content: { ...s.content, brandName: e.target.value } }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">서브 타이틀 (공급 유형)</label>
                      <input
                        type="text"
                        value={store.content.brandSubtitle}
                        onChange={(e) =>
                          setStore((s) => ({ ...s, content: { ...s.content, brandSubtitle: e.target.value } }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">대표 문의전화</label>
                      <input
                        type="text"
                        value={store.content.phoneNumber}
                        onChange={(e) =>
                          setStore((s) => ({ ...s, content: { ...s.content, phoneNumber: e.target.value } }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md font-mono-num"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">홍보관 주소</label>
                      <input
                        type="text"
                        value={store.content.modelHouseAddress}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: { ...s.content, modelHouseAddress: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">현장 위치</label>
                      <input
                        type="text"
                        value={store.content.siteAddress}
                        onChange={(e) =>
                          setStore((s) => ({ ...s, content: { ...s.content, siteAddress: e.target.value } }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">시행사</label>
                        <input
                          type="text"
                          value={store.content.developerName}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: { ...s.content, developerName: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">시공사</label>
                        <input
                          type="text"
                          value={store.content.constructorName}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: { ...s.content, constructorName: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">카카오톡 채널 URL</label>
                        <input
                          type="url"
                          value={store.content.socialLinks.kakaoUrl}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: {
                                ...s.content,
                                socialLinks: { ...s.content.socialLinks, kakaoUrl: e.target.value },
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">네이버 블로그 URL</label>
                        <input
                          type="url"
                          value={store.content.socialLinks.naverBlogUrl}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: {
                                ...s.content,
                                socialLinks: { ...s.content.socialLinks, naverBlogUrl: e.target.value },
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">유튜브 채널 URL</label>
                        <input
                          type="url"
                          value={store.content.socialLinks.youtubeUrl}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: {
                                ...s.content,
                                socialLinks: { ...s.content.socialLinks, youtubeUrl: e.target.value },
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        관심고객 데이터 수신 Formspree URL
                      </label>
                      <input
                        type="url"
                        value={store.content.formspreeEndpoint}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: { ...s.content, formspreeEndpoint: e.target.value },
                          }))
                        }
                        placeholder="https://formspree.io/f/meakgror"
                        className="w-full px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">하단 면책 문구</label>
                      <textarea
                        rows={2}
                        value={store.content.footerNotice}
                        onChange={(e) =>
                          setStore((s) => ({ ...s, content: { ...s.content, footerNotice: e.target.value } }))
                        }
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                      />
                    </div>
                  </div>
                )}

                {contentSubTab === 'hero' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">상단 강조 문구</label>
                        <input
                          type="text"
                          value={store.content.hero.kicker}
                          onChange={(e) =>
                            setStore((s) => ({
                              ...s,
                              content: {
                                ...s.content,
                                hero: { ...s.content.hero, kicker: e.target.value },
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">주요 버튼 텍스트</label>
                          <input
                            type="text"
                            value={store.content.hero.primaryCtaLabel}
                            onChange={(e) =>
                              setStore((s) => ({
                                ...s,
                                content: {
                                  ...s.content,
                                  hero: { ...s.content.hero, primaryCtaLabel: e.target.value },
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">보조 버튼 텍스트</label>
                          <input
                            type="text"
                            value={store.content.hero.secondaryCtaLabel}
                            onChange={(e) =>
                              setStore((s) => ({
                                ...s,
                                content: {
                                  ...s.content,
                                  hero: { ...s.content.hero, secondaryCtaLabel: e.target.value },
                                },
                              }))
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        메인 헤드라인 (줄바꿈 지원)
                      </label>
                      <textarea
                        rows={2}
                        value={store.content.hero.headline}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              hero: { ...s.content.hero, headline: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">서브 설명</label>
                      <textarea
                        rows={2}
                        value={store.content.hero.subheadline}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              hero: { ...s.content.hero, subheadline: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>

                    <ImageField
                      label="히어로 대표 사진"
                      value={store.content.hero.heroImageUrl}
                      onChange={(url) =>
                        setStore((s) => ({
                          ...s,
                          content: {
                            ...s.content,
                            hero: { ...s.content.hero, heroImageUrl: url },
                          },
                        }))
                      }
                      token={token}
                    />

                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-xs font-semibold text-slate-700 mb-3">상단 4단 핵심 지표</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {store.content.keyMetrics.map((metric, idx) => (
                          <div key={metric.id} className="p-4 border border-slate-200 rounded-lg space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={metric.label}
                                onChange={(e) => {
                                  const next = [...store.content.keyMetrics];
                                  next[idx] = { ...next[idx], label: e.target.value };
                                  setStore((s) => ({ ...s, content: { ...s.content, keyMetrics: next } }));
                                }}
                                placeholder="항목명"
                                className="px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                              />
                              <input
                                type="text"
                                value={metric.value}
                                onChange={(e) => {
                                  const next = [...store.content.keyMetrics];
                                  next[idx] = { ...next[idx], value: e.target.value };
                                  setStore((s) => ({ ...s, content: { ...s.content, keyMetrics: next } }));
                                }}
                                placeholder="강조 수치"
                                className="px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded"
                              />
                            </div>
                            <input
                              type="text"
                              value={metric.detail}
                              onChange={(e) => {
                                const next = [...store.content.keyMetrics];
                                next[idx] = { ...next[idx], detail: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, keyMetrics: next } }));
                              }}
                              placeholder="세부 설명"
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {contentSubTab === 'overview' && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">사업개요 제목</label>
                      <input
                        type="text"
                        value={store.content.overview.sectionTitle}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              overview: { ...s.content.overview, sectionTitle: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">사업개요 설명</label>
                      <textarea
                        rows={2}
                        value={store.content.overview.sectionDescription}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              overview: { ...s.content.overview, sectionDescription: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <ImageField
                      label="조감도 이미지"
                      value={store.content.overview.aerialImageUrl}
                      onChange={(url) =>
                        setStore((s) => ({
                          ...s,
                          content: {
                            ...s.content,
                            overview: { ...s.content.overview, aerialImageUrl: url },
                          },
                        }))
                      }
                      token={token}
                    />
                    <div className="pt-4 border-t border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-slate-700">사업개요 표 항목</p>
                        <button
                          type="button"
                          onClick={() => {
                            const nextRows = [
                              ...store.content.overview.rows,
                              { id: `row-${Date.now()}`, label: '새 항목', value: '내용 입력' },
                            ];
                            setStore((s) => ({
                              ...s,
                              content: {
                                ...s.content,
                                overview: { ...s.content.overview, rows: nextRows },
                              },
                            }));
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> 행 추가
                        </button>
                      </div>
                      {store.content.overview.rows.map((row, idx) => (
                        <div key={row.id} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={row.label}
                            onChange={(e) => {
                              const next = [...store.content.overview.rows];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, overview: { ...s.content.overview, rows: next } },
                              }));
                            }}
                            className="w-1/3 px-3 py-2 text-xs border border-slate-300 rounded-md"
                          />
                          <input
                            type="text"
                            value={row.value}
                            onChange={(e) => {
                              const next = [...store.content.overview.rows];
                              next[idx] = { ...next[idx], value: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, overview: { ...s.content.overview, rows: next } },
                              }));
                            }}
                            className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-md"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = store.content.overview.rows.filter((r) => r.id !== row.id);
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, overview: { ...s.content.overview, rows: next } },
                              }));
                            }}
                            className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {contentSubTab === 'benefits' && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">섹션 제목</label>
                      <input
                        type="text"
                        value={store.content.benefits.sectionTitle}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              benefits: { ...s.content.benefits, sectionTitle: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {store.content.benefits.items.map((item, idx) => (
                        <div key={item.id} className="p-4 border border-slate-200 rounded-lg space-y-2.5">
                          <div className="grid grid-cols-3 gap-2">
                            <input
                              type="text"
                              value={item.number}
                              onChange={(e) => {
                                const next = [...store.content.benefits.items];
                                next[idx] = { ...next[idx], number: e.target.value };
                                setStore((s) => ({
                                  ...s,
                                  content: { ...s.content, benefits: { ...s.content.benefits, items: next } },
                                }));
                              }}
                              className="px-2.5 py-1.5 text-xs font-mono-num border border-slate-300 rounded"
                            />
                            <input
                              type="text"
                              value={item.highlight}
                              onChange={(e) => {
                                const next = [...store.content.benefits.items];
                                next[idx] = { ...next[idx], highlight: e.target.value };
                                setStore((s) => ({
                                  ...s,
                                  content: { ...s.content, benefits: { ...s.content.benefits, items: next } },
                                }));
                              }}
                              className="col-span-2 px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const next = [...store.content.benefits.items];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, benefits: { ...s.content.benefits, items: next } },
                              }));
                            }}
                            className="w-full px-2.5 py-1.5 text-sm font-semibold border border-slate-300 rounded"
                          />
                          <textarea
                            rows={2}
                            value={item.summary}
                            onChange={(e) => {
                              const next = [...store.content.benefits.items];
                              next[idx] = { ...next[idx], summary: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, benefits: { ...s.content.benefits, items: next } },
                              }));
                            }}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {contentSubTab === 'location' && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">입지환경 제목</label>
                      <input
                        type="text"
                        value={store.content.location.sectionTitle}
                        onChange={(e) =>
                          setStore((s) => ({
                            ...s,
                            content: {
                              ...s.content,
                              location: { ...s.content.location, sectionTitle: e.target.value },
                            },
                          }))
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                      />
                    </div>
                    <ImageField
                      label="입지·커뮤니티 이미지"
                      value={store.content.location.imageUrl}
                      onChange={(url) =>
                        setStore((s) => ({
                          ...s,
                          content: {
                            ...s.content,
                            location: { ...s.content.location, imageUrl: url },
                          },
                        }))
                      }
                      token={token}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                      {store.content.location.points.map((pt, idx) => (
                        <div key={pt.id} className="p-4 border border-slate-200 rounded-lg space-y-2">
                          <input
                            type="text"
                            value={pt.category}
                            onChange={(e) => {
                              const next = [...store.content.location.points];
                              next[idx] = { ...next[idx], category: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, location: { ...s.content.location, points: next } },
                              }));
                            }}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                          />
                          <input
                            type="text"
                            value={pt.title}
                            onChange={(e) => {
                              const next = [...store.content.location.points];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, location: { ...s.content.location, points: next } },
                              }));
                            }}
                            className="w-full px-2.5 py-1.5 text-sm font-semibold border border-slate-300 rounded"
                          />
                          <textarea
                            rows={2}
                            value={pt.description}
                            onChange={(e) => {
                              const next = [...store.content.location.points];
                              next[idx] = { ...next[idx], description: e.target.value };
                              setStore((s) => ({
                                ...s,
                                content: { ...s.content, location: { ...s.content.location, points: next } },
                              }));
                            }}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {contentSubTab === 'units' && (
                  <div className="space-y-6">
                    {store.content.unitTypes.map((unit, idx) => (
                      <div key={unit.id} className="p-5 border border-slate-200 rounded-xl space-y-4">
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">타입명</label>
                            <input
                              type="text"
                              value={unit.name}
                              onChange={(e) => {
                                const next = [...store.content.unitTypes];
                                next[idx] = { ...next[idx], name: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">평형 표기</label>
                            <input
                              type="text"
                              value={unit.pyeongLabel}
                              onChange={(e) => {
                                const next = [...store.content.unitTypes];
                                next[idx] = { ...next[idx], pyeongLabel: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">공급세대수</label>
                            <input
                              type="text"
                              value={unit.supplyCount}
                              onChange={(e) => {
                                const next = [...store.content.unitTypes];
                                next[idx] = { ...next[idx], supplyCount: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">전용면적</label>
                            <input
                              type="text"
                              value={unit.exclusiveArea}
                              onChange={(e) => {
                                const next = [...store.content.unitTypes];
                                next[idx] = { ...next[idx], exclusiveArea: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-500 mb-1">공급면적</label>
                            <input
                              type="text"
                              value={unit.supplyArea}
                              onChange={(e) => {
                                const next = [...store.content.unitTypes];
                                next[idx] = { ...next[idx], supplyArea: e.target.value };
                                setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                              }}
                              className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">평면 구조 요약</label>
                          <input
                            type="text"
                            value={unit.structure}
                            onChange={(e) => {
                              const next = [...store.content.unitTypes];
                              next[idx] = { ...next[idx], structure: e.target.value };
                              setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                            }}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-500 mb-1">상세 설명</label>
                          <textarea
                            rows={2}
                            value={unit.description}
                            onChange={(e) => {
                              const next = [...store.content.unitTypes];
                              next[idx] = { ...next[idx], description: e.target.value };
                              setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                            }}
                            className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <ImageField
                            label={`${unit.name} 실내 인테리어 이미지`}
                            value={unit.interiorImageUrl}
                            onChange={(url) => {
                              const next = [...store.content.unitTypes];
                              next[idx] = { ...next[idx], interiorImageUrl: url };
                              setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                            }}
                            token={token}
                          />
                          <ImageField
                            label={`${unit.name} 평면도 이미지`}
                            value={unit.floorPlanImageUrl}
                            onChange={(url) => {
                              const next = [...store.content.unitTypes];
                              next[idx] = { ...next[idx], floorPlanImageUrl: url };
                              setStore((s) => ({ ...s, content: { ...s.content, unitTypes: next } }));
                            }}
                            token={token}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: THEME, COLORS & FONTS */}
          {activeTab === 'theme' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-950">테마·색상·폰트 커스터마이징</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    변경 즉시 화면 스타일에 반영되며 저장 시 모든 방문자에게 적용됩니다.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveTheme()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? '저장 중...' : '테마 설정 저장'}</span>
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-3">추천 화이트 & 그린 컬러 프리셋</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const selected = store.theme.accentColor.toLowerCase() === preset.accentColor.toLowerCase();
                    return (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() =>
                          syncNextStore({
                            ...store,
                            theme: {
                              ...store.theme,
                              accentColor: preset.accentColor,
                              accentHoverColor: preset.accentHoverColor,
                              accentTintColor: preset.accentTintColor,
                              backgroundColor: preset.backgroundColor,
                              surfaceColor: preset.surfaceColor,
                            },
                          })
                        }
                        className={`p-4 border rounded-lg text-left cursor-pointer transition-colors ${
                          selected ? 'border-emerald-800 bg-emerald-50/40' : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="w-5 h-5 rounded border border-slate-200"
                            style={{ backgroundColor: preset.accentColor }}
                          />
                          <span
                            className="w-5 h-5 rounded border border-slate-200"
                            style={{ backgroundColor: preset.backgroundColor }}
                          />
                        </div>
                        <p className="text-xs font-bold text-slate-900">{preset.name}</p>
                        <p className="text-[11px] font-mono-num text-slate-500 mt-0.5">{preset.accentColor}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-slate-200">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">포인트 컬러 (녹색 계열)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={store.theme.accentColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, accentColor: e.target.value },
                        })
                      }
                      className="w-10 h-10 p-0.5 border border-slate-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={store.theme.accentColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, accentColor: e.target.value },
                        })
                      }
                      className="flex-1 px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">기본 배경 컬러</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={store.theme.backgroundColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, backgroundColor: e.target.value },
                        })
                      }
                      className="w-10 h-10 p-0.5 border border-slate-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={store.theme.backgroundColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, backgroundColor: e.target.value },
                        })
                      }
                      className="flex-1 px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">보조 섹션 배경 컬러</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={store.theme.surfaceColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, surfaceColor: e.target.value },
                        })
                      }
                      className="w-10 h-10 p-0.5 border border-slate-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={store.theme.surfaceColor}
                      onChange={(e) =>
                        syncNextStore({
                          ...store,
                          theme: { ...store.theme, surfaceColor: e.target.value },
                        })
                      }
                      className="flex-1 px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">제목 서체(폰트) 스타일</label>
                  <div className="space-y-2">
                    {[
                      { id: 'noto-serif', label: '클래식 에디토리얼 명조 (Noto Serif KR)' },
                      { id: 'gowun-batang', label: '단아한 고운바탕 세리프 (Gowun Batang)' },
                      { id: 'modern-sans', label: '깔끔한 모던 고딕 (Plus Jakarta + Noto Sans KR)' },
                    ].map((font) => (
                      <label
                        key={font.id}
                        className="flex items-center gap-2.5 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50"
                      >
                        <input
                          type="radio"
                          name="fontPreset"
                          checked={store.theme.fontPreset === font.id}
                          onChange={() =>
                            syncNextStore({
                              ...store,
                              theme: { ...store.theme, fontPreset: font.id as FontPreset },
                            })
                          }
                          className="accent-emerald-800"
                        />
                        <span className="text-xs font-medium text-slate-800">{font.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">카드 및 버튼 모서리 곡률</label>
                  <div className="space-y-2">
                    {[
                      { id: 'sharp', label: '직선 건축형 (2px)' },
                      { id: 'refined', label: '세련된 표준형 (8px)' },
                      { id: 'soft', label: '부드러운 라운드형 (14px)' },
                    ].map((rad) => (
                      <label
                        key={rad.id}
                        className="flex items-center gap-2.5 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50"
                      >
                        <input
                          type="radio"
                          name="radiusPreset"
                          checked={store.theme.radiusPreset === rad.id}
                          onChange={() =>
                            syncNextStore({
                              ...store,
                              theme: { ...store.theme, radiusPreset: rad.id as RadiusPreset },
                            })
                          }
                          className="accent-emerald-800"
                        />
                        <span className="text-xs font-medium text-slate-800">{rad.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SEO, SEARCH ADVISOR & ADSENSE */}
          {activeTab === 'seo' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-950">SEO · 서치어드바이저 · 애드센스 설정</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    구글 서치 콘솔, 네이버 서치어드바이저 인증코드 및 Google AdSense 연동을 관리합니다.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveSeo()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? '저장 중...' : 'SEO 설정 저장'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    웹사이트 제목 (&lt;title&gt; / OpenGraph Title)
                  </label>
                  <input
                    type="text"
                    value={store.seo.siteTitle}
                    onChange={(e) =>
                      setStore((s) => ({ ...s, seo: { ...s.seo, siteTitle: e.target.value } }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    검색엔진 설명 (Meta Description)
                  </label>
                  <textarea
                    rows={2}
                    value={store.seo.metaDescription}
                    onChange={(e) =>
                      setStore((s) => ({ ...s, seo: { ...s.seo, metaDescription: e.target.value } }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">핵심 키워드 (Keywords)</label>
                  <input
                    type="text"
                    value={store.seo.keywords}
                    onChange={(e) =>
                      setStore((s) => ({ ...s, seo: { ...s.seo, keywords: e.target.value } }))
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Google Search Console 소유권 인증 코드
                  </label>
                  <input
                    type="text"
                    value={store.seo.googleSiteVerification}
                    onChange={(e) =>
                      setStore((s) => ({
                        ...s,
                        seo: { ...s.seo, googleSiteVerification: e.target.value },
                      }))
                    }
                    placeholder="google-site-verification content 값"
                    className="w-full px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Naver Search Advisor 소유권 인증 코드
                  </label>
                  <input
                    type="text"
                    value={store.seo.naverSiteVerification}
                    onChange={(e) =>
                      setStore((s) => ({
                        ...s,
                        seo: { ...s.seo, naverSiteVerification: e.target.value },
                      }))
                    }
                    placeholder="naver-site-verification content 값"
                    className="w-full px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Google AdSense 게시자 ID (ca-pub-...)
                  </label>
                  <input
                    type="text"
                    value={store.seo.adsenseClientId}
                    onChange={(e) =>
                      setStore((s) => ({
                        ...s,
                        seo: { ...s.seo, adsenseClientId: e.target.value },
                      }))
                    }
                    placeholder="ca-pub-0000000000000000"
                    className="w-full px-3 py-2 text-xs font-mono-num border border-slate-300 rounded-md"
                  />
                </div>

                <div className="flex items-end pb-1">
                  <label className="flex items-center gap-2.5 text-xs font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={store.seo.enableAdSenseSlots}
                      onChange={(e) =>
                        setStore((s) => ({
                          ...s,
                          seo: { ...s.seo, enableAdSenseSlots: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-emerald-800"
                    />
                    <span>홈페이지 본문 내 반응형 애드센스 광고 슬롯 표시</span>
                  </label>
                </div>

                <div className="md:col-span-2">
                  <ImageField
                    label="소셜 공유 대표 이미지 (OG Image)"
                    value={store.seo.ogImageUrl}
                    onChange={(url) =>
                      setStore((s) => ({ ...s, seo: { ...s.seo, ogImageUrl: url } }))
                    }
                    token={token}
                  />
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-700">
                    HTML &lt;head&gt; 태그 미리보기 (index.html 자동 반영)
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(generatedHeadSnippet).catch(() => {});
                      setCopiedHeadCode(true);
                      setTimeout(() => setCopiedHeadCode(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedHeadCode ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedHeadCode ? '복사됨' : '태그 복사'}</span>
                  </button>
                </div>
                <pre className="p-4 text-[11px] font-mono-num bg-slate-900 text-slate-100 rounded-lg overflow-x-auto leading-relaxed">
                  {generatedHeadSnippet}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 5: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(['전체', '접수대기', '상담진행', '방문완료'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInquiryFilter(st)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                        inquiryFilter === st
                          ? 'bg-emerald-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="search"
                    value={inquirySearch}
                    onChange={(e) => setInquirySearch(e.target.value)}
                    placeholder="이름 또는 연락처 검색"
                    className="px-3 py-1.5 text-xs border border-slate-300 rounded-md"
                  />
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV 내보내기</span>
                  </button>
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="p-10 text-center text-sm text-slate-500">
                  조건에 맞는 관심고객 접수 내역이 없습니다.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">접수일시</th>
                        <th className="py-3 px-4">성함</th>
                        <th className="py-3 px-4">연락처</th>
                        <th className="py-3 px-4">관심타입</th>
                        <th className="py-3 px-4">방문희망일</th>
                        <th className="py-3 px-4">문의내용</th>
                        <th className="py-3 px-4">상담상태</th>
                        <th className="py-3 px-4 text-right">관리</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                      {filteredInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono-num text-xs text-slate-500 whitespace-nowrap">
                            {inq.createdAt}
                          </td>
                          <td className="py-3 px-4 font-semibold text-slate-950 whitespace-nowrap">
                            {inq.name}
                          </td>
                          <td className="py-3 px-4 font-mono-num text-slate-800 whitespace-nowrap">
                            {inq.phone}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">{inq.interestedType}</td>
                          <td className="py-3 px-4 font-mono-num text-xs text-slate-600 whitespace-nowrap">
                            {inq.visitDate || '-'}
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600 max-w-xs truncate">
                            {inq.message || '-'}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                handleInquiryStatusChange(inq.id, e.target.value as InquiryStatus)
                              }
                              className="px-2 py-1 text-xs font-medium border border-slate-300 rounded bg-white"
                            >
                              <option value="접수대기">접수대기</option>
                              <option value="상담진행">상담진행</option>
                              <option value="방문완료">방문완료</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq.id)}
                              aria-label="삭제"
                              className="p-1.5 text-slate-400 hover:text-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
