import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Copy, MapPin, Phone, Search, Share2, X } from 'lucide-react';
import type { PostCategory, PostItem, SiteContent } from '../types/cms.ts';
import { SafeImage } from './SafeImage.tsx';

interface PostsAndInquirySectionProps {
  content: SiteContent;
  posts: PostItem[];
  preselectedUnit: string;
  onPostViewed: (postId: string, views: number) => void;
}

const POST_CATEGORIES: Array<'전체' | PostCategory> = [
  '전체',
  '모집안내',
  '분양뉴스',
  '공지사항',
  '이벤트',
];

export function PostsAndInquirySection({
  content,
  posts,
  preselectedUnit,
  onPostViewed,
}: PostsAndInquirySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | PostCategory>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<PostItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Inquiry Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (preselectedUnit) {
      setMessage((prev) => (prev.trim() ? prev : `[${preselectedUnit} 상담 문의] `));
    }
  }, [preselectedUnit]);

  const sortedPosts = [...posts].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.publishedAt.localeCompare(a.publishedAt);
  });

  const filteredPosts = sortedPosts.filter((post) => {
    const matchesCat = selectedCategory === '전체' || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.content.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleOpenPost = async (post: PostItem) => {
    setActivePost(post);
    try {
      const res = await fetch(`/api/posts/${encodeURIComponent(post.id)}/view`, {
        method: 'POST',
      });
      if (res.ok) {
        const data = (await res.json()) as { views: number };
        onPostViewed(post.id, data.views);
        setActivePost((prev) => (prev && prev.id === post.id ? { ...prev, views: data.views } : prev));
      }
    } catch {
      // Non-critical telemetry failure
    }
  };

  const handleSharePost = async (post: PostItem) => {
    const shareUrl = `${window.location.origin}/#posts`;
    const shareText = `[${content.brandName}] ${post.title}\n문의: ${content.phoneNumber}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const handleSubmitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!agreed) {
      setSubmitError('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }
    if (name.trim().length < 2) {
      setSubmitError('성함을 2자 이상 입력해 주세요.');
      return;
    }
    if (phone.replace(/[^0-9]/g, '').length < 9) {
      setSubmitError('올바른 연락처(휴대전화 번호)를 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        phone: phone.trim(),
        interestedType: preselectedUnit || '일반 상담',
        visitDate: '',
        message: message.trim(),
      };

      const formspreeUrl = (content.formspreeEndpoint || 'https://formspree.io/f/meakgror').trim();
      const formspreeRequest = formspreeUrl
        ? fetch(formspreeUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              단지명: content.brandName,
              성함: payload.name,
              연락처: payload.phone,
              문의사항: payload.message || '-',
              _subject: `[${content.brandName}] 관심고객 등록 - ${payload.name}`,
            }),
          })
        : Promise.resolve(null);

      const localApiRequest = fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const [formspreeResult, localResult] = await Promise.allSettled([
        formspreeRequest,
        localApiRequest,
      ]);

      const formspreeOk =
        formspreeResult.status === 'fulfilled' &&
        (formspreeResult.value === null || formspreeResult.value.ok);
      const localOk =
        localResult.status === 'fulfilled' && localResult.value.ok;

      if (!formspreeOk && !localOk) {
        let errMessage = '접수 중 오류가 발생했습니다. 대표번호로 문의해 주세요.';
        if (localResult.status === 'fulfilled') {
          const errData = (await localResult.value.json().catch(() => ({}))) as { error?: string };
          if (errData.error) errMessage = errData.error;
        }
        throw new Error(errMessage);
      }

      setSubmitSuccess(true);
      setName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : '접수 처리 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Section 05: News & Announcements Board */}
      <section id="posts" className="py-20 lg:py-28 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
                05. 분양 소식 및 공고
              </p>
              <h2 className="font-display-kr text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight">
                새로운 모집 안내와 단지 소식
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Category Filter */}
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 border border-slate-200 bg-slate-50"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                {POST_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                      }`}
                      style={{
                        backgroundColor: active ? 'var(--cc-accent)' : 'transparent',
                        borderRadius: 'calc(var(--cc-radius) - 2px)',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="소식 검색"
                  aria-label="소식 검색"
                  className="w-full sm:w-48 pl-9 pr-3 py-2 text-sm border border-slate-200 bg-white text-slate-900 focus:outline-none focus:border-[var(--cc-accent)]"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                />
              </div>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div
              className="border border-slate-200 p-12 text-center bg-slate-50"
              style={{ borderRadius: 'var(--cc-radius)' }}
            >
              <p className="text-sm text-slate-600">등록된 게시글이 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => handleOpenPost(post)}
                  className="group border border-slate-200 bg-white overflow-hidden cursor-pointer hover:border-slate-300 transition-colors flex flex-col sm:flex-row"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  <div className="sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                    <SafeImage
                      src={post.imageUrl}
                      alt={post.title}
                      fallbackLabel={post.category}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-semibold" style={{ color: 'var(--cc-accent)' }}>
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{post.publishedAt}</span>
                        {post.pinned && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-slate-700 font-medium">주요공지</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug mb-2 group-hover:underline">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="tabular-nums">조회 {post.views.toLocaleString()}</span>
                      <span className="font-medium text-slate-800">자세히 보기 →</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 06: Customer Inquiry & Model House Visit */}
      <section
        id="inquiry"
        className="py-20 lg:py-28 border-b border-slate-200"
        style={{ backgroundColor: 'var(--cc-surface)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Info & Direct Call */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-sm font-semibold tracking-wide mb-3" style={{ color: 'var(--cc-accent)' }}>
                  06. 관심고객 등록 및 방문 예약
                </p>
                <h2
                  className="font-display-kr text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-snug mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  잔여 세대·임대 조건 1:1 우선 안내를 신청하세요
                </h2>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  관심고객으로 등록하시면 타입별 임대보증금 및 월세 전환 조건, 로열층 잔여 세대 현황을 빠르고 정확하게 안내해 드립니다.
                </p>
              </div>

              <div
                className="bg-white border border-slate-200 p-7 space-y-5"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--cc-accent)' }} />
                  <div>
                    <p className="text-xs font-medium text-slate-500">분양 및 입주 대표전화</p>
                    <a
                      href={`tel:${content.phoneNumber}`}
                      className="font-mono-num text-2xl font-bold text-slate-950 hover:underline"
                    >
                      {content.phoneNumber}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--cc-accent)' }} />
                  <div>
                    <p className="text-xs font-medium text-slate-500">홍보관 · 현장 위치</p>
                    <p className="text-sm font-medium text-slate-900 mt-0.5">
                      {content.modelHouseAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                  <Clock className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--cc-accent)' }} />
                  <div>
                    <p className="text-xs font-medium text-slate-500">운영 시간</p>
                    <p className="text-sm font-medium text-slate-900 mt-0.5">
                      평일·주말 오전 10:00 ~ 오후 18:00 (연중무휴)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Registration Form */}
            <div className="lg:col-span-7">
              <div
                className="bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 h-full"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                {submitSuccess ? (
                  <div className="py-12 text-center">
                    <CheckCircle2
                      className="w-12 h-12 mx-auto mb-4"
                      style={{ color: 'var(--cc-accent)' }}
                    />
                    <h3 className="font-display-kr text-2xl font-bold text-slate-950 mb-2">
                      관심고객 등록이 완료되었습니다
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-8">
                      담당 상담사가 확인 후 순차적으로 연락드리겠습니다. 급한 문의는 대표번호({content.phoneNumber})로 바로 연결 가능합니다.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccess(false)}
                      className="px-5 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer"
                      style={{ borderRadius: 'var(--cc-radius)' }}
                    >
                      추가 상담 신청하기
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitInquiry} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="inq-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          성함 <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="예: 홍길동"
                          className="w-full px-4 py-3 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[var(--cc-accent)]"
                          style={{ borderRadius: 'var(--cc-radius)' }}
                        />
                      </div>

                      <div>
                        <label htmlFor="inq-phone" className="block text-sm font-semibold text-slate-800 mb-1.5">
                          연락처 <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="예: 010-1234-5678"
                          className="w-full px-4 py-3 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[var(--cc-accent)]"
                          style={{ borderRadius: 'var(--cc-radius)' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-msg" className="block text-sm font-semibold text-slate-800 mb-1.5">
                        문의 사항 (선택)
                      </label>
                      <textarea
                        id="inq-msg"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="희망 층수, 보증금 상담 등 궁금하신 사항을 남겨주세요."
                        className="w-full px-4 py-3 text-sm border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-[var(--cc-accent)]"
                        style={{ borderRadius: 'var(--cc-radius)' }}
                      />
                    </div>

                    <div className="flex items-start gap-2.5">
                      <input
                        id="inq-agree"
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[var(--cc-accent)]"
                      />
                      <label htmlFor="inq-agree" className="text-xs sm:text-sm text-slate-600 leading-snug">
                        분양 상담 및 홍보관 방문 예약 안내를 위한 개인정보(성함, 연락처) 수집·이용에 동의합니다.
                      </label>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="px-4 py-3 text-sm text-rose-800 bg-rose-50 border border-rose-200"
                        style={{ borderRadius: 'var(--cc-radius)' }}
                      >
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 text-sm sm:text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--cc-accent)',
                        borderRadius: 'var(--cc-radius)',
                      }}
                    >
                      {submitting ? '접수 중...' : '관심고객 등록 및 상담 신청'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white border border-slate-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl"
            style={{ borderRadius: 'var(--cc-radius)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4 z-10">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold" style={{ color: 'var(--cc-accent)' }}>
                  {activePost.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activePost.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">조회 {activePost.views.toLocaleString()}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="닫기"
                className="w-9 h-9 inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                style={{ borderRadius: 'var(--cc-radius)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display-kr text-xl sm:text-2xl font-bold text-slate-950 leading-snug mb-5">
                {activePost.title}
              </h3>

              {activePost.imageUrl && (
                <div
                  className="mb-6 overflow-hidden border border-slate-200 aspect-[16/9]"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  <SafeImage
                    src={activePost.imageUrl}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line mb-8">
                {activePost.content}
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  분양 및 계약 문의: <strong className="text-slate-900">{content.phoneNumber}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleSharePost(activePost)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer"
                  style={{ borderRadius: 'var(--cc-radius)' }}
                >
                  {copiedId === activePost.id ? (
                    <>
                      <Copy className="w-3.5 h-3.5" style={{ color: 'var(--cc-accent)' }} />
                      <span>공유 링크가 복사되었습니다</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>소식 공유하기</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
