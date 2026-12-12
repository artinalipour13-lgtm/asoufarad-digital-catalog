import express from 'express'
import Database from 'better-sqlite3'
import { z } from 'zod'
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const PORT = Number(process.env.PORT || 8000)
const DB_PATH = process.env.DB_PATH || resolve(process.cwd(), 'data/app.db')
const SESSION_SECRET = process.env.SESSION_SECRET || ''
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || ''
const SESSION_HOURS = 12

if (!SESSION_SECRET) {
  console.warn('[api] SESSION_SECRET is not set — using an insecure development fallback.')
}

mkdirSync(dirname(DB_PATH), { recursive: true })
const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  request_type TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL DEFAULT 'project',
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  business_name TEXT,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  budget TEXT,
  contact_method TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  description TEXT,
  challenge TEXT,
  solution TEXT,
  technologies TEXT,
  cover_image TEXT,
  gallery TEXT,
  featured INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1,
  live_url TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS faqs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`)

/* ------------------------------------------------------------------ */
/* Seed                                                                */
/* ------------------------------------------------------------------ */

const now = () => new Date().toISOString()

const DEFAULT_SETTINGS = {
  hero_title: 'آینده را با هوش مصنوعی هوشمندتر می‌سازیم.',
  hero_subtitle:
    'از توسعه دستیارهای هوشمند و اتوماسیون فرایندها تا طراحی وب‌سایت و آموزش فناوری‌های نوین؛ در اسوفراد ایده‌ها را به راهکارهای کاربردی تبدیل می‌کنیم.',
  about_title: 'فناوری را به راهکارهای واقعی تبدیل می‌کنیم.',
  about_text:
    'اسوفراد با تمرکز بر توسعه، آموزش و پیاده‌سازی هوش مصنوعی، به کسب‌وکارها و افراد کمک می‌کند از ظرفیت فناوری‌های نوین برای ساخت آینده‌ای هوشمندتر استفاده کنند.',
  contact_email: '',
  contact_phone: '03136250433',
  contact_mobile: '09304643964',
  contact_address: 'اصفهان، ایران',
  contact_whatsapp: '989304643964',
  social_instagram: 'https://instagram.com/asoufarad',
  social_telegram: 'https://t.me/asoufarad',
  social_linkedin: '',
  stats: '[]',
  testimonials: '[]',
  service_overrides: '{}',
}

const SEED_PROJECTS = [
  {
    slug: 'asoufarad-digital-catalog',
    title: 'کاتالوگ دیجیتال اسوفراد',
    category: 'web',
    summary:
      'وب‌سایت کاتالوگ خدمات اسوفراد با تمرکز بر معرفی حرفه‌ای پکیج‌ها، روند همکاری و مسیر ارتباط با مخاطب.',
    description:
      'کاتالوگ دیجیتال اسوفراد برای معرفی منظم خدمات، پکیج‌ها و استانداردهای همکاری طراحی و منتشر شده است. این پروژه با ساختاری سبک و سریع، تجربه‌ای خوانا برای مخاطبان ایجاد می‌کند و مسیر تماس را ساده می‌سازد.',
    challenge:
      'نیاز به یک مرجع روشن و قابل به‌روزرسانی برای معرفی خدمات، بدون وابستگی به پلتفرم‌های خارجی و با بارگذاری سریع.',
    solution:
      'طراحی یک وب‌سایت ایستا با تمرکز بر تایپوگرافی فارسی، ساختار بخش‌بندی‌شده خدمات و مسیر تماس مستقیم؛ همراه با بهینه‌سازی برای نمایش در موبایل.',
    technologies: JSON.stringify(['HTML', 'CSS', 'JavaScript', 'GitHub Pages']),
    cover_image: '/media/project-catalog.jpg',
    gallery: JSON.stringify([]),
    featured: 1,
    published: 1,
    live_url: 'https://artinalipour13-lgtm.github.io/asoufarad-digital-catalog/',
  },
  {
    slug: 'asoufarad-corporate-website',
    title: 'وب‌سایت شرکتی اسوفراد',
    category: 'web',
    summary:
      'وب‌سایت شرکتی چندصفحه‌ای با معماری مستقل، طراحی اختصاصی، فرم‌های هوشمند و پنل مدیریت محتوا.',
    description:
      'این وب‌سایت با هدف ساخت هویت دیجیتال اسوفراد در حوزه هوش مصنوعی طراحی شده است؛ مجموعه‌ای از صفحات مستقل برای خدمات، پروژه‌ها، آموزش و ارتباط، همراه با فرم‌های چندمرحله‌ای و پنل مدیریت محتوا.',
    challenge:
      'یکپارچه‌سازی معرفی خدمات تخصصی، نمونه‌کارها و مسیرهای درخواست در یک تجربه منسجم و سریع، با امکان به‌روزرسانی محتوا توسط تیم.',
    solution:
      'معماری کامپوننت‌محور با مسیرهای مستقل، طراحی واکنش‌گرا با تمرکز بر خوانایی فارسی، فرم‌های اعتبارسنجی‌شده و ذخیره‌سازی امن درخواست‌ها.',
    technologies: JSON.stringify(['React', 'TypeScript', 'Vite', 'Node.js', 'SQLite']),
    cover_image: '/media/project-website.jpg',
    gallery: JSON.stringify([]),
    featured: 1,
    published: 1,
    live_url: null,
  },
]

const SEED_FAQS = [
  [
    'چه خدماتی ارائه می‌دهید؟',
    'اسوفراد در پنج حوزه فعالیت می‌کند: توسعه عامل‌ها و دستیارهای هوشمند، اتوماسیون هوشمند فرایندها، طراحی و توسعه وب‌سایت و سامانه‌ها، آموزش هوش مصنوعی و مشاوره و پیاده‌سازی راهکارهای هوش مصنوعی.',
    'خدمات',
  ],
  [
    'برای شروع همکاری چه اطلاعاتی لازم است؟',
    'یک توضیح کوتاه درباره نیاز، هدف و بازه زمانی مورد نظر کافی است. فرم «شروع پروژه» همین موارد را مرحله‌به‌مرحله می‌پرسد تا گفت‌وگوی اولیه دقیق‌تر باشد.',
    'همکاری',
  ],
  [
    'هزینه پروژه چگونه مشخص می‌شود؟',
    'هزینه بر اساس دامنه کار، پیچیدگی فنی و زمان مورد نیاز تعیین می‌شود. پس از بررسی درخواست و روشن شدن نیازها، پیشنهاد شفاف ارائه می‌شود.',
    'همکاری',
  ],
  [
    'آیا امکان همکاری و پیگیری آنلاین وجود دارد؟',
    'جلسات، هماهنگی و پیگیری مراحل پروژه به‌صورت آنلاین قابل انجام است. شکل برگزاری جلسات بر اساس موقعیت پروژه و نظر طرفین هماهنگ می‌شود.',
    'همکاری',
  ],
  [
    'اتوماسیون با n8n چه مزیتی دارد؟',
    'n8n امکان اتصال سرویس‌ها و ساخت گردش‌کارهای قابل مشاهده و قابل ویرایش را فراهم می‌کند. این یعنی فرایندها به‌جای کدهای پراکنده، در قالبی روشن طراحی و نگهداری می‌شوند.',
    'فنی',
  ],
  [
    'داده‌ها و اطلاعات ما چگونه محافظت می‌شود؟',
    'دسترسی به داده‌ها محدود به نیاز پروژه است و سطح دسترسی‌ها در توافق همکاری مشخص می‌شود. برای اطلاعات حساس، شرایط محرمانگی و نحوه نگهداری داده پیش از شروع کار توافق می‌شود.',
    'فنی',
  ],
  [
    'دوره‌های آموزشی برای چه سطحی مناسب است؟',
    'دوره‌ها از سطح مقدماتی تا کاربردی و تخصصی طراحی می‌شوند. سطح و سرفصل بر اساس نیاز شرکت‌کنندگان یا تیم درخواست‌کننده تنظیم می‌شود.',
    'آموزش',
  ],
  [
    'زمان‌بندی و شکل برگزاری دوره‌ها چگونه است؟',
    'زمان‌بندی، ظرفیت و شکل برگزاری دوره‌ها بر اساس هماهنگی با درخواست‌کننده مشخص می‌شود. برای دریافت اطلاعات به‌روز، درخواست خود را از طریق فرم آموزش ثبت کنید.',
    'آموزش',
  ],
  [
    'پشتیبانی پس از تحویل چگونه انجام می‌شود؟',
    'دوره پشتیبانی و شرایط آن در پیشنهاد هر پروژه مشخص می‌شود. در طول این دوره، رفع اشکال و راهنمایی برای استفاده صحیح از محصول ارائه می‌شود.',
    'پشتیبانی',
  ],
  [
    'پروژه‌های کوچک را هم انجام می‌دهید؟',
    'دامنه همکاری بر اساس نیاز تعیین می‌شود. اگر تصور می‌کنید پروژه شما کوچک است، در فرم درخواست توضیح دهید تا مسیر مناسب پیشنهاد شود.',
    'همکاری',
  ],
  [
    'از چه فناوری‌هایی استفاده می‌کنید؟',
    'انتخاب فناوری بر اساس نیاز پروژه انجام می‌شود. در پروژه‌های وب از React، TypeScript و Node.js، در اتوماسیون از n8n و در راهکارهای هوش مصنوعی از مدل‌ها و سرویس‌های متناسب با نیاز استفاده می‌شود.',
    'فنی',
  ],
  [
    'چگونه درخواست مشاوره ثبت کنم؟',
    'از صفحه «تماس با ما» یا فرم «شروع پروژه» می‌توانید درخواست خود را ثبت کنید. پس از دریافت درخواست، برای هماهنگی جلسه اولیه با شما تماس گرفته می‌شود.',
    'خدمات',
  ],
]

function seed() {
  const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)')
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) insertSetting.run(key, value)

  const projectCount = db.prepare('SELECT COUNT(*) AS count FROM projects').get().count
  if (!projectCount) {
    const insert = db.prepare(`
      INSERT INTO projects (slug, title, category, summary, description, challenge, solution,
        technologies, cover_image, gallery, featured, published, live_url, created_at)
      VALUES (@slug, @title, @category, @summary, @description, @challenge, @solution,
        @technologies, @cover_image, @gallery, @featured, @published, @live_url, @created_at)
    `)
    for (const project of SEED_PROJECTS) insert.run({ ...project, created_at: now() })
  }

  const faqCount = db.prepare('SELECT COUNT(*) AS count FROM faqs').get().count
  if (!faqCount) {
    const insert = db.prepare(
      'INSERT INTO faqs (question, answer, category, sort_order, published) VALUES (?, ?, ?, ?, 1)',
    )
    SEED_FAQS.forEach(([question, answer, category], index) =>
      insert.run(question, answer, category, index + 1),
    )
  }

  const existing = db.prepare('SELECT * FROM users WHERE username = ?').get(ADMIN_USERNAME)
  if (ADMIN_PASSWORD) {
    if (!existing) {
      db.prepare(
        'INSERT INTO users (username, password_hash, role, created_at) VALUES (?, ?, ?, ?)',
      ).run(ADMIN_USERNAME, hashPassword(ADMIN_PASSWORD), 'admin', now())
    } else if (!verifyPassword(ADMIN_PASSWORD, existing.password_hash)) {
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(
        hashPassword(ADMIN_PASSWORD),
        existing.id,
      )
    }
  } else if (!existing) {
    db.prepare(
      'INSERT INTO users (username, password_hash, role, created_at) VALUES (?, ?, ?, ?)',
    ).run(ADMIN_USERNAME, hashPassword(randomBytes(24).toString('hex')), 'admin', now())
    console.warn('[api] ADMIN_PASSWORD is not set — admin login is disabled until it is provided.')
  }
}

/* ------------------------------------------------------------------ */
/* Auth helpers                                                        */
/* ------------------------------------------------------------------ */

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

function verifyPassword(password, stored) {
  const [salt, hash] = String(stored).split(':')
  if (!salt || !hash) return false
  const test = scryptSync(password, salt, 64)
  const expected = Buffer.from(hash, 'hex')
  return expected.length === test.length && timingSafeEqual(expected, test)
}

const secret = SESSION_SECRET || 'asoufarad-dev-insecure-secret'

function signSession(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const signature = createHmac('sha256', secret).update(data).digest('base64url')
  return `${data}.${signature}`
}

function verifySession(token) {
  if (!token || !token.includes('.')) return null
  const [data, signature] = token.split('.')
  const expected = createHmac('sha256', secret).update(data).digest('base64url')
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString())
    if (!payload.exp || payload.exp < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || ''
  const result = {}
  for (const part of header.split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    result[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim())
  }
  return result
}

function currentUser(req) {
  const token = parseCookies(req).asf_session
  const payload = verifySession(token)
  if (!payload) return null
  const user = db.prepare('SELECT id, username, role FROM users WHERE id = ?').get(payload.uid)
  return user || null
}

function requireAdmin(req, res, next) {
  const user = currentUser(req)
  if (!user || user.role !== 'admin') {
    return res.status(401).json({ message: 'دسترسی نیازمند ورود به پنل مدیریت است.' })
  }
  req.user = user
  next()
}

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

class ValidationError extends Error {
  constructor(fields) {
    super('اطلاعات ارسالی کامل یا معتبر نیست.')
    this.fields = fields
  }
}

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
const normalizeDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
const normalizePhone = (value) => normalizeDigits(value).replace(/\D/g, '')
const phonePattern = /^(?:09\d{9}|0\d{10})$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const optionalEmail = z
  .union([z.string(), z.undefined(), z.null()])
  .transform((value) => (value ? String(value).trim() : ''))
  .refine((value) => !value || emailPattern.test(value), 'ایمیل وارد شده معتبر نیست.')

const phoneField = z
  .string({ required_error: 'شماره تماس را وارد کنید.' })
  .transform(normalizePhone)
  .refine((value) => phonePattern.test(value), 'شماره تماس معتبر وارد کنید.')

const contactSchema = z.object({
  name: z.string().trim().min(3, 'نام و نام خانوادگی را کامل وارد کنید.').max(120),
  phone: phoneField,
  email: optionalEmail.optional(),
  request_type: z.enum(['ai', 'automation', 'web', 'education', 'consulting', 'other']),
  message: z
    .string()
    .trim()
    .min(10, 'توضیحات را کامل‌تر بنویسید (حداقل ۱۰ کاراکتر).')
    .max(4000, 'توضیحات بیش از حد طولانی است.'),
  website: z.string().optional(),
  started_at: z.number().optional(),
})

const inquirySchema = z.object({
  full_name: z.string().trim().min(3, 'نام و نام خانوادگی را کامل وارد کنید.').max(120),
  phone: phoneField,
  email: optionalEmail.optional(),
  business_name: z.string().trim().max(160).optional(),
  category: z.enum(['ai', 'automation', 'web', 'education', 'consulting', 'other']),
  description: z
    .string()
    .trim()
    .min(20, 'توضیحات پروژه را کامل‌تر بنویسید (حداقل ۲۰ کاراکتر).')
    .max(6000, 'توضیحات بیش از حد طولانی است.'),
  budget: z.string().max(40).optional(),
  contact_method: z.enum(['phone', 'whatsapp', 'email']),
  website: z.string().optional(),
  started_at: z.number().optional(),
})

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .max(200)
    .refine((value) => emailPattern.test(value), 'ایمیل معتبر وارد کنید.'),
})

function parseBody(schema, body) {
  const result = schema.safeParse(body)
  if (!result.success) {
    const fields = {}
    for (const issue of result.error.issues) {
      const key = issue.path[0] || 'form'
      if (!fields[key]) fields[key] = issue.message
    }
    throw new ValidationError(fields)
  }
  return result.data
}

function isBot(body) {
  if (body && typeof body.website === 'string' && body.website.trim()) return true
  if (body && typeof body.started_at === 'number' && Date.now() - body.started_at < 700) return true
  return false
}

/* ------------------------------------------------------------------ */
/* Rate limiting                                                       */
/* ------------------------------------------------------------------ */

const hits = new Map()

function rateLimited(ip, limit = 8, windowMs = 10 * 60 * 1000) {
  const key = String(ip || 'unknown')
  const current = (hits.get(key) || []).filter((time) => Date.now() - time < windowMs)
  if (current.length >= limit) return true
  current.push(Date.now())
  hits.set(key, current)
  return false
}

/* ------------------------------------------------------------------ */
/* Settings helpers                                                    */
/* ------------------------------------------------------------------ */

const JSON_KEYS = new Set(['stats', 'testimonials', 'service_overrides'])
const ALLOWED_SETTING_KEYS = new Set(Object.keys(DEFAULT_SETTINGS))

function getSettings() {
  const rows = db.prepare('SELECT key, value FROM settings').all()
  const settings = {}
  for (const row of rows) {
    if (JSON_KEYS.has(row.key)) {
      try {
        settings[row.key] = JSON.parse(row.value)
      } catch {
        settings[row.key] = row.key === 'service_overrides' ? {} : []
      }
    } else {
      settings[row.key] = row.value
    }
  }
  return settings
}

function saveSettings(patch) {
  const statement = db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  )
  for (const [key, value] of Object.entries(patch)) {
    if (!ALLOWED_SETTING_KEYS.has(key)) continue
    let stored
    if (JSON_KEYS.has(key)) {
      stored = JSON.stringify(value ?? (key === 'service_overrides' ? {} : []))
    } else {
      stored = String(value ?? '')
    }
    statement.run(key, stored)
  }
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

seed()

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', true)
app.use(express.json({ limit: '128kb' }))
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'asoufarad-api', time: now() })
})

app.get('/api/site', (req, res) => {
  const faqs = db
    .prepare(
      'SELECT id, question, answer, category, sort_order FROM faqs WHERE published = 1 ORDER BY sort_order, id',
    )
    .all()
  res.json({ settings: getSettings(), services: [], faqs })
})

function mapProject(row) {
  if (!row) return null
  return {
    ...row,
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    technologies: safeJson(row.technologies, []),
    gallery: safeJson(row.gallery, []),
  }
}

function safeJson(value, fallback) {
  if (!value) return fallback
  try {
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

app.get('/api/projects', (req, res) => {
  const rows = db
    .prepare('SELECT * FROM projects WHERE published = 1 ORDER BY featured DESC, id DESC')
    .all()
  const category = String(req.query.category || 'all')
  const projects = rows
    .map(mapProject)
    .filter((project) => category === 'all' || project.category === category)
  res.json({ projects })
})

app.get('/api/projects/:slug', (req, res) => {
  const row = db.prepare('SELECT * FROM projects WHERE slug = ? AND published = 1').get(req.params.slug)
  if (!row) return res.status(404).json({ message: 'پروژه‌ای با این نشانی پیدا نشد.' })
  const project = mapProject(row)
  const related = db
    .prepare(
      'SELECT * FROM projects WHERE published = 1 AND id != ? ORDER BY (category = ?) DESC, featured DESC, id DESC LIMIT 2',
    )
    .all(row.id, row.category)
    .map(mapProject)
  res.json({ project, related })
})

/* ----------------------------- public forms ----------------------- */

app.post('/api/contact', (req, res, next) => {
  try {
    if (isBot(req.body)) return res.status(400).json({ message: 'درخواست معتبر نیست.' })
    if (rateLimited(req.ip)) {
      return res.status(429).json({ message: 'تعداد درخواست‌ها زیاد است. لطفاً کمی بعد تلاش کنید.' })
    }
    const data = parseBody(contactSchema, req.body)
    const duplicate = db
      .prepare(
        "SELECT id FROM contact_messages WHERE phone = ? AND message = ? AND created_at > ? LIMIT 1",
      )
      .get(data.phone, data.message, new Date(Date.now() - 2 * 60 * 1000).toISOString())
    if (duplicate) {
      return res.status(429).json({ message: 'این درخواست به‌تازگی ثبت شده است.' })
    }
    const info = db
      .prepare(
        'INSERT INTO contact_messages (name, phone, email, request_type, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      )
      .run(
        data.name,
        data.phone,
        data.email || null,
        data.request_type,
        data.message,
        'new',
        now(),
      )
    res.status(201).json({ ok: true, id: info.lastInsertRowid })
  } catch (error) {
    next(error)
  }
})

app.post('/api/inquiries', (req, res, next) => {
  try {
    if (isBot(req.body)) return res.status(400).json({ message: 'درخواست معتبر نیست.' })
    if (rateLimited(req.ip)) {
      return res.status(429).json({ message: 'تعداد درخواست‌ها زیاد است. لطفاً کمی بعد تلاش کنید.' })
    }
    const data = parseBody(inquirySchema, req.body)
    const duplicate = db
      .prepare(
        'SELECT id FROM inquiries WHERE phone = ? AND description = ? AND created_at > ? LIMIT 1',
      )
      .get(data.phone, data.description, new Date(Date.now() - 2 * 60 * 1000).toISOString())
    if (duplicate) {
      return res.status(429).json({ message: 'این درخواست به‌تازگی ثبت شده است.' })
    }
    const kind = data.category === 'consulting' ? 'consultation' : 'project'
    const info = db
      .prepare(
        `INSERT INTO inquiries
          (kind, full_name, phone, email, business_name, category, description, budget, contact_method, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`,
      )
      .run(
        kind,
        data.full_name,
        data.phone,
        data.email || null,
        data.business_name || null,
        data.category,
        data.description,
        data.budget || null,
        data.contact_method,
        now(),
      )
    res.status(201).json({ ok: true, id: info.lastInsertRowid, kind })
  } catch (error) {
    next(error)
  }
})

app.post('/api/newsletter', (req, res, next) => {
  try {
    if (isBot(req.body)) return res.status(400).json({ message: 'درخواست معتبر نیست.' })
    if (rateLimited(req.ip, 5)) {
      return res.status(429).json({ message: 'تعداد درخواست‌ها زیاد است. لطفاً کمی بعد تلاش کنید.' })
    }
    const data = parseBody(newsletterSchema, req.body)
    const email = data.email.toLowerCase()
    const existing = db.prepare('SELECT id FROM newsletter_subscribers WHERE email = ?').get(email)
    if (existing) {
      return res.status(200).json({ ok: true, message: 'این ایمیل قبلاً ثبت شده است.' })
    }
    db.prepare('INSERT INTO newsletter_subscribers (email, created_at) VALUES (?, ?)').run(email, now())
    res.status(201).json({ ok: true })
  } catch (error) {
    next(error)
  }
})

/* ----------------------------- admin auth ------------------------- */

app.post('/api/admin/login', (req, res) => {
  const username = String(req.body?.username || '').trim()
  const password = String(req.body?.password || '')
  if (!username || !password) {
    return res.status(400).json({ message: 'نام کاربری و رمز عبور را وارد کنید.' })
  }
  if (rateLimited(`login:${req.ip}`, 10, 15 * 60 * 1000)) {
    return res.status(429).json({ message: 'تلاش‌های ورود بیش از حد مجاز است. کمی بعد تلاش کنید.' })
  }
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ message: 'نام کاربری یا رمز عبور نادرست است.' })
  }
  const token = signSession({
    uid: user.id,
    role: user.role,
    exp: Date.now() + SESSION_HOURS * 60 * 60 * 1000,
  })
  res.cookie('asf_session', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: SESSION_HOURS * 60 * 60 * 1000,
    path: '/',
  })
  res.json({ user: { id: user.id, username: user.username, role: user.role } })
})

app.post('/api/admin/logout', (req, res) => {
  res.clearCookie('asf_session', { path: '/' })
  res.json({ ok: true })
})

app.get('/api/admin/me', (req, res) => {
  const user = currentUser(req)
  if (!user) return res.status(401).json({ message: 'ورود لازم است.' })
  res.json({ user })
})

/* ----------------------------- admin data ------------------------- */

app.get('/api/admin/overview', requireAdmin, (req, res) => {
  const count = (sql) => db.prepare(sql).get().count
  res.json({
    counts: {
      messages: count("SELECT COUNT(*) AS count FROM contact_messages WHERE status = 'new'"),
      messages_total: count('SELECT COUNT(*) AS count FROM contact_messages'),
      inquiries: count("SELECT COUNT(*) AS count FROM inquiries WHERE kind = 'project' AND status = 'new'"),
      inquiries_total: count("SELECT COUNT(*) AS count FROM inquiries WHERE kind = 'project'"),
      consultations: count(
        "SELECT COUNT(*) AS count FROM inquiries WHERE kind = 'consultation' AND status = 'new'",
      ),
      subscribers: count('SELECT COUNT(*) AS count FROM newsletter_subscribers'),
      projects: count('SELECT COUNT(*) AS count FROM projects'),
      faqs: count('SELECT COUNT(*) AS count FROM faqs'),
    },
  })
})

app.get('/api/admin/messages', requireAdmin, (req, res) => {
  const items = db.prepare('SELECT * FROM contact_messages ORDER BY id DESC').all()
  res.json({ items })
})

app.patch('/api/admin/messages/:id', requireAdmin, (req, res) => {
  const status = String(req.body?.status || '')
  if (!['new', 'read', 'done', 'archived'].includes(status)) {
    return res.status(400).json({ message: 'وضعیت نامعتبر است.' })
  }
  db.prepare('UPDATE contact_messages SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json({ ok: true })
})

app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM contact_messages WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

app.get('/api/admin/inquiries', requireAdmin, (req, res) => {
  const kind = req.query.kind === 'consultation' ? 'consultation' : 'project'
  const items = db
    .prepare('SELECT * FROM inquiries WHERE kind = ? ORDER BY id DESC')
    .all(kind)
  res.json({ items })
})

app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  const status = String(req.body?.status || '')
  if (!['new', 'read', 'done', 'archived'].includes(status)) {
    return res.status(400).json({ message: 'وضعیت نامعتبر است.' })
  }
  db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json({ ok: true })
})

app.delete('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM inquiries WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

app.get('/api/admin/newsletter', requireAdmin, (req, res) => {
  const items = db.prepare('SELECT * FROM newsletter_subscribers ORDER BY id DESC').all()
  res.json({ items })
})

app.delete('/api/admin/newsletter/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM newsletter_subscribers WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

const projectSchema = z.object({
  title: z.string().trim().min(3, 'عنوان پروژه را وارد کنید.').max(160),
  slug: z
    .string()
    .trim()
    .min(3, 'نشانی پروژه را وارد کنید.')
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'نشانی فقط شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.'),
  category: z.enum(['ai', 'automation', 'web', 'app', 'education']),
  summary: z.string().trim().min(10, 'خلاصه پروژه را کامل‌تر بنویسید.').max(400),
  description: z.string().trim().max(6000).optional().default(''),
  challenge: z.string().trim().max(4000).optional().default(''),
  solution: z.string().trim().max(4000).optional().default(''),
  technologies: z.array(z.string().trim().max(60)).max(20).optional().default([]),
  cover_image: z.string().trim().max(500).optional().default(''),
  gallery: z.array(z.string().trim().max(500)).max(12).optional().default([]),
  live_url: z.string().trim().max(500).optional().default(''),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
})

app.get('/api/admin/projects', requireAdmin, (req, res) => {
  const items = db.prepare('SELECT * FROM projects ORDER BY id DESC').all().map(mapProject)
  res.json({ items })
})

app.post('/api/admin/projects', requireAdmin, (req, res, next) => {
  try {
    const data = parseBody(projectSchema, req.body)
    const exists = db.prepare('SELECT id FROM projects WHERE slug = ?').get(data.slug)
    if (exists) return res.status(409).json({ message: 'این نشانی قبلاً استفاده شده است.' })
    const info = db
      .prepare(
        `INSERT INTO projects
          (slug, title, category, summary, description, challenge, solution, technologies,
           cover_image, gallery, featured, published, live_url, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        data.slug,
        data.title,
        data.category,
        data.summary,
        data.description,
        data.challenge,
        data.solution,
        JSON.stringify(data.technologies),
        data.cover_image || null,
        JSON.stringify(data.gallery),
        data.featured ? 1 : 0,
        data.published ? 1 : 0,
        data.live_url || null,
        now(),
      )
    res.status(201).json({ item: mapProject(db.prepare('SELECT * FROM projects WHERE id = ?').get(info.lastInsertRowid)) })
  } catch (error) {
    next(error)
  }
})

app.put('/api/admin/projects/:id', requireAdmin, (req, res, next) => {
  try {
    const data = parseBody(projectSchema, req.body)
    const current = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id)
    if (!current) return res.status(404).json({ message: 'پروژه پیدا نشد.' })
    const conflict = db
      .prepare('SELECT id FROM projects WHERE slug = ? AND id != ?')
      .get(data.slug, req.params.id)
    if (conflict) return res.status(409).json({ message: 'این نشانی قبلاً استفاده شده است.' })
    db.prepare(
      `UPDATE projects SET slug = ?, title = ?, category = ?, summary = ?, description = ?,
        challenge = ?, solution = ?, technologies = ?, cover_image = ?, gallery = ?,
        featured = ?, published = ?, live_url = ? WHERE id = ?`,
    ).run(
      data.slug,
      data.title,
      data.category,
      data.summary,
      data.description,
      data.challenge,
      data.solution,
      JSON.stringify(data.technologies),
      data.cover_image || null,
      JSON.stringify(data.gallery),
      data.featured ? 1 : 0,
      data.published ? 1 : 0,
      data.live_url || null,
      req.params.id,
    )
    res.json({ item: mapProject(db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id)) })
  } catch (error) {
    next(error)
  }
})

app.delete('/api/admin/projects/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM projects WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

const faqSchema = z.object({
  question: z.string().trim().min(5, 'پرسش را کامل بنویسید.').max(300),
  answer: z.string().trim().min(10, 'پاسخ را کامل‌تر بنویسید.').max(4000),
  category: z.string().trim().min(2, 'دسته را وارد کنید.').max(60),
  sort_order: z.number().int().min(0).max(9999).optional().default(0),
  published: z.boolean().optional().default(true),
})

app.get('/api/admin/faqs', requireAdmin, (req, res) => {
  const items = db.prepare('SELECT * FROM faqs ORDER BY sort_order, id').all()
  res.json({ items: items.map((item) => ({ ...item, published: Boolean(item.published) })) })
})

app.post('/api/admin/faqs', requireAdmin, (req, res, next) => {
  try {
    const data = parseBody(faqSchema, req.body)
    const info = db
      .prepare('INSERT INTO faqs (question, answer, category, sort_order, published) VALUES (?, ?, ?, ?, ?)')
      .run(data.question, data.answer, data.category, data.sort_order, data.published ? 1 : 0)
    res.status(201).json({ item: db.prepare('SELECT * FROM faqs WHERE id = ?').get(info.lastInsertRowid) })
  } catch (error) {
    next(error)
  }
})

app.put('/api/admin/faqs/:id', requireAdmin, (req, res, next) => {
  try {
    const data = parseBody(faqSchema, req.body)
    db.prepare(
      'UPDATE faqs SET question = ?, answer = ?, category = ?, sort_order = ?, published = ? WHERE id = ?',
    ).run(data.question, data.answer, data.category, data.sort_order, data.published ? 1 : 0, req.params.id)
    res.json({ item: db.prepare('SELECT * FROM faqs WHERE id = ?').get(req.params.id) })
  } catch (error) {
    next(error)
  }
})

app.delete('/api/admin/faqs/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(req.params.id)
  res.json({ ok: true })
})

app.get('/api/admin/settings', requireAdmin, (req, res) => {
  res.json({ settings: getSettings() })
})

app.put('/api/admin/settings', requireAdmin, (req, res, next) => {
  try {
    const body = req.body || {}
    const patch = {}
    for (const [key, value] of Object.entries(body)) {
      if (!ALLOWED_SETTING_KEYS.has(key)) continue
      patch[key] = value
    }
    if (patch.stats && !Array.isArray(patch.stats)) {
      throw new ValidationError({ stats: 'قالب آمار معتبر نیست.' })
    }
    if (patch.testimonials && !Array.isArray(patch.testimonials)) {
      throw new ValidationError({ testimonials: 'قالب نظرات معتبر نیست.' })
    }
    if (patch.service_overrides && typeof patch.service_overrides !== 'object') {
      throw new ValidationError({ service_overrides: 'قالب محتوای خدمات معتبر نیست.' })
    }
    saveSettings(patch)
    res.json({ settings: getSettings() })
  } catch (error) {
    next(error)
  }
})

/* ----------------------------- errors ----------------------------- */

app.use((req, res) => {
  res.status(404).json({ message: 'مسیر مورد نظر پیدا نشد.' })
})

app.use((error, req, res, next) => {
  if (error instanceof ValidationError) {
    return res.status(400).json({ message: error.message, fields: error.fields })
  }
  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'قالب درخواست معتبر نیست.' })
  }
  console.error('[api] unhandled error:', error)
  res.status(500).json({ message: 'خطای سرور. لطفاً دوباره تلاش کنید.' })
})

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`[api] ASOUFARAD API listening on 0.0.0.0:${PORT} — db: ${DB_PATH}`)
})

function shutdown() {
  server.close(() => {
    try {
      db.close()
    } finally {
      process.exit(0)
    }
  })
}

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
