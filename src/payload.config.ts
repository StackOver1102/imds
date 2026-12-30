import path from 'path'
import { fileURLToPath } from 'url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor, LinkFeature } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { vi } from '@payloadcms/translations/languages/vi'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Categories, Courses, Posts, Services } from './collections/content'
import { Documents, Media, Redirects, Submissions, Users } from './collections/system'
import { About, Home, Navigation, PageSeo, Platform, Settings } from './globals'
import { migrations } from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const smtp = process.env.SMTP_HOST

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: 'users',
    importMap: { baseDir: dirname },
    meta: { titleSuffix: ' · iMDS' },
    components: { graphics: { Logo: '/components/AdminLogo#AdminLogo' } },
  },
  i18n: { supportedLanguages: { vi, en }, fallbackLanguage: 'vi' },
  localization: {
    locales: [
      { code: 'vi', label: 'Tiếng Việt' },
      { code: 'en', label: 'English' },
      { code: 'zh', label: '中文' },
    ],
    defaultLocale: 'vi',
    fallback: true,
  },
  collections: [Posts, Categories, Services, Media, Courses, Documents, Submissions, Redirects, Users],
  globals: [Home, About, Platform, Navigation, PageSeo, Settings],
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures.filter((f) => f.key !== 'link'),
      LinkFeature({ enabledCollections: [] }),
    ],
  }),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
    prodMigrations: migrations,
  }),
  email: smtp
    ? nodemailerAdapter({
        defaultFromAddress: process.env.SMTP_FROM || process.env.SMTP_USER || '',
        defaultFromName: 'iMDS Website',
        transportOptions: {
          host: smtp,
          port: Number(process.env.SMTP_PORT || 587),
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  plugins: [
    seoPlugin({
      collections: ['posts', 'services', 'courses'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => (doc?.title ? `${doc.title} | iMDS` : ''),
      generateDescription: ({ doc }) => doc?.summary || '',
    }),
  ],
  upload: { limits: { fileSize: 50 * 1024 * 1024 } },
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  onInit: async (payload) => {
    if (process.env.SEED_CONTENT === 'true') {
      const { seed } = await import('./seed')
      await seed(payload)
    }
  },
})
