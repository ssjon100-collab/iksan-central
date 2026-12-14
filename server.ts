import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import { DEFAULT_CMS_STORE } from './src/data/defaultCmsData.ts';
import type { CmsStore, CustomerInquiry, InquiryStatus, PostCategory, PostItem } from './src/types/cms.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '7758';
const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'cms-store.json');
const UPLOAD_DIR = path.resolve(__dirname, 'public', 'uploads');

const activeTokens = new Set<string>();

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

function readStore(): CmsStore {
  ensureDirectories();
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_CMS_STORE, null, 2), 'utf-8');
    return structuredClone(DEFAULT_CMS_STORE);
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CmsStore>;
    return {
      theme: { ...DEFAULT_CMS_STORE.theme, ...(parsed.theme || {}) },
      content: {
        ...DEFAULT_CMS_STORE.content,
        ...(parsed.content || {}),
        hero: { ...DEFAULT_CMS_STORE.content.hero, ...(parsed.content?.hero || {}) },
        overview: { ...DEFAULT_CMS_STORE.content.overview, ...(parsed.content?.overview || {}) },
        benefits: { ...DEFAULT_CMS_STORE.content.benefits, ...(parsed.content?.benefits || {}) },
        location: { ...DEFAULT_CMS_STORE.content.location, ...(parsed.content?.location || {}) },
        socialLinks: { ...DEFAULT_CMS_STORE.content.socialLinks, ...(parsed.content?.socialLinks || {}) },
      },
      seo: { ...DEFAULT_CMS_STORE.seo, ...(parsed.seo || {}) },
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_CMS_STORE.posts,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : DEFAULT_CMS_STORE.inquiries,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return structuredClone(DEFAULT_CMS_STORE);
  }
}

function writeStore(store: CmsStore): CmsStore {
  ensureDirectories();
  const next: CmsStore = {
    ...store,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(next, null, 2), 'utf-8');
  return next;
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token || !activeTokens.has(token)) {
    res.status(401).json({ error: '관리자 인증이 필요합니다.' });
    return;
  }
  next();
}

function formatKoreaTimestamp(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));
  app.use('/uploads', express.static(UPLOAD_DIR));

  // Public CMS data (excludes private customer inquiries)
  app.get('/api/cms', (_req, res) => {
    const store = readStore();
    res.json({
      theme: store.theme,
      content: store.content,
      seo: store.seo,
      posts: store.posts,
      updatedAt: store.updatedAt,
    });
  });

  // Public inquiry registration ("관심고객등록")
  app.post('/api/inquiries', (req, res) => {
    const body = req.body as {
      name?: string;
      phone?: string;
      interestedType?: string;
      visitDate?: string;
      message?: string;
    };
    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    if (!name || name.length < 2) {
      res.status(400).json({ error: '성함을 정확히 입력해 주세요.' });
      return;
    }
    if (!phone || phone.replace(/[^0-9]/g, '').length < 9) {
      res.status(400).json({ error: '연락처를 정확히 입력해 주세요.' });
      return;
    }

    const store = readStore();
    const newInquiry: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      name: name.slice(0, 40),
      phone: phone.slice(0, 30),
      interestedType: (body.interestedType || '84㎡ A').slice(0, 40),
      visitDate: (body.visitDate || '').slice(0, 20),
      message: (body.message || '').trim().slice(0, 500),
      status: '접수대기',
      createdAt: formatKoreaTimestamp(),
    };
    store.inquiries = [newInquiry, ...store.inquiries];
    writeStore(store);
    res.status(201).json({ ok: true, id: newInquiry.id });
  });

  // Increment post view count
  app.post('/api/posts/:id/view', (req, res) => {
    const store = readStore();
    const post = store.posts.find((p) => p.id === req.params.id);
    if (!post) {
      res.status(404).json({ error: '게시글을 찾을 수 없습니다.' });
      return;
    }
    post.views = (post.views || 0) + 1;
    writeStore(store);
    res.json({ views: post.views });
  });

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const { password } = (req.body || {}) as { password?: string };
    const provided = String(password || '').trim();
    const expected = String(ADMIN_PASSWORD).trim();

    const providedBuf = Buffer.from(provided);
    const expectedBuf = Buffer.from(expected);
    const matches =
      providedBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(providedBuf, expectedBuf);

    if (!matches) {
      res.status(401).json({ error: '관리자 비밀번호가 올바르지 않습니다.' });
      return;
    }
    const token = crypto.randomBytes(24).toString('hex');
    activeTokens.add(token);
    res.json({ token });
  });

  app.post('/api/admin/logout', (req, res) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
    if (token) activeTokens.delete(token);
    res.json({ ok: true });
  });

  // Admin full store read
  app.get('/api/admin/store', requireAdmin, (_req, res) => {
    res.json(readStore());
  });

  // Admin update theme
  app.put('/api/admin/theme', requireAdmin, (req, res) => {
    const store = readStore();
    store.theme = { ...store.theme, ...(req.body || {}) };
    const saved = writeStore(store);
    res.json(saved.theme);
  });

  // Admin update content
  app.put('/api/admin/content', requireAdmin, (req, res) => {
    const store = readStore();
    store.content = { ...store.content, ...(req.body || {}) };
    const saved = writeStore(store);
    res.json(saved.content);
  });

  // Admin update SEO & AdSense
  app.put('/api/admin/seo', requireAdmin, (req, res) => {
    const store = readStore();
    store.seo = { ...store.seo, ...(req.body || {}) };
    const saved = writeStore(store);
    res.json(saved.seo);
  });

  // Admin posts CRUD
  app.post('/api/admin/posts', requireAdmin, (req, res) => {
    const body = req.body as Partial<PostItem>;
    const title = (body.title || '').trim();
    const content = (body.content || '').trim();
    if (!title || !content) {
      res.status(400).json({ error: '제목과 본문 내용을 모두 입력해 주세요.' });
      return;
    }
    const store = readStore();
    const validCategories: PostCategory[] = ['공지사항', '모집안내', '분양뉴스', '이벤트'];
    const category = validCategories.includes(body.category as PostCategory)
      ? (body.category as PostCategory)
      : '공지사항';

    const newPost: PostItem = {
      id: `post-${Date.now()}`,
      category,
      title,
      summary: (body.summary || content.slice(0, 110)).trim(),
      content,
      imageUrl: (body.imageUrl || '/src/assets/images/hero_central_county_1797212374820.jpg').trim(),
      publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
      pinned: Boolean(body.pinned),
      views: 0,
    };
    store.posts = [newPost, ...store.posts];
    writeStore(store);
    res.status(201).json(newPost);
  });

  app.put('/api/admin/posts/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const idx = store.posts.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: '게시글을 찾을 수 없습니다.' });
      return;
    }
    store.posts[idx] = {
      ...store.posts[idx],
      ...(req.body || {}),
      id: store.posts[idx].id,
    };
    writeStore(store);
    res.json(store.posts[idx]);
  });

  app.delete('/api/admin/posts/:id', requireAdmin, (req, res) => {
    const store = readStore();
    store.posts = store.posts.filter((p) => p.id !== req.params.id);
    writeStore(store);
    res.json({ ok: true });
  });

  // Admin inquiry management
  app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const item = store.inquiries.find((i) => i.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: '문의 내역을 찾을 수 없습니다.' });
      return;
    }
    const allowedStatuses: InquiryStatus[] = ['접수대기', '상담진행', '방문완료'];
    if (req.body?.status && allowedStatuses.includes(req.body.status as InquiryStatus)) {
      item.status = req.body.status as InquiryStatus;
    }
    writeStore(store);
    res.json(item);
  });

  app.delete('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const store = readStore();
    store.inquiries = store.inquiries.filter((i) => i.id !== req.params.id);
    writeStore(store);
    res.json({ ok: true });
  });

  // Admin image upload (base64 data URL)
  app.post('/api/admin/upload-image', requireAdmin, (req, res) => {
    const { dataUrl, filename } = (req.body || {}) as { dataUrl?: string; filename?: string };
    if (!dataUrl || !dataUrl.startsWith('data:image/')) {
      res.status(400).json({ error: '올바른 이미지 파일이 아닙니다.' });
      return;
    }
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,(.+)$/);
    if (!match) {
      res.status(400).json({ error: '지원되는 이미지 형식(PNG, JPG, WEBP, GIF)이 아닙니다.' });
      return;
    }
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const safeName = (filename || 'asset').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'asset';
    const outName = `${safeName}_${Date.now()}.${ext}`;
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.byteLength > 5 * 1024 * 1024) {
      res.status(400).json({ error: '이미지 크기는 5MB 이하만 업로드할 수 있습니다.' });
      return;
    }
    ensureDirectories();
    fs.writeFileSync(path.join(UPLOAD_DIR, outName), buffer);
    res.json({ url: `/uploads/${outName}` });
  });

  // Admin reset to sample data
  app.post('/api/admin/reset', requireAdmin, (_req, res) => {
    const current = readStore();
    const resetStore: CmsStore = {
      ...structuredClone(DEFAULT_CMS_STORE),
      inquiries: current.inquiries,
      updatedAt: new Date().toISOString(),
    };
    const saved = writeStore(resetStore);
    res.json(saved);
  });

  // Vite dev middleware or static dist serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
