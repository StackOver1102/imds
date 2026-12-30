import path from 'path'
import type { Payload } from 'payload'
import { locales } from '../i18n/routes'
import { courses, globalsData, posts, postCategory, seo, services } from './data'

const asset = (f: string) => path.resolve(process.cwd(), 'seed-assets', f)
const context = { skipRevalidate: true }

/** Ảnh của Quang Nguyen Vinh trên Pexels (giấy phép Pexels, dùng thương mại được): số 35105437 và 35105457. */
export async function addPhotos(payload: Payload) {
  const add = async (file: string, vi: string, en: string, zh: string) => {
    const { id } = await payload.create({ collection: 'media', locale: 'vi', context, filePath: asset(file), data: { alt: vi } })
    await payload.update({ collection: 'media', id, locale: 'en', context, data: { alt: en } })
    await payload.update({ collection: 'media', id, locale: 'zh', context, data: { alt: zh } })
    return id
  }
  return {
    hero: await add('hero-energy.jpg', 'Cánh đồng điện mặt trời và tua-bin gió dưới chân núi ở Việt Nam', 'Solar farm and wind turbines at the foot of a mountain in Vietnam', '越南山脚下的太阳能电站与风力发电机'),
    about: await add('about-energy.jpg', 'Các dãy pin mặt trời xen thảm cỏ xanh, phía xa là tua-bin gió', 'Rows of solar panels over green grass with wind turbines in the distance', '绿草间成排的太阳能板，远处是风力发电机'),
  }
}

/** Nạp nội dung ban đầu từ profile iMDS. Bỏ qua nếu đã có dịch vụ. */
export async function seed(payload: Payload) {
  const { totalDocs } = await payload.count({ collection: 'services' })
  if (totalDocs > 0) return payload.logger.info('Đã có nội dung, bỏ qua bước nạp mẫu.')
  payload.logger.info('Đang nạp nội dung mẫu...')

  const { hero, about } = await addPhotos(payload)

  type Tri = { slug: string; shared?: object; vi: object; en: object; zh: object }
  const addAll = async (collection: 'services' | 'courses' | 'posts' | 'categories', rows: Tri[]) => {
    const ids: Record<string, number> = {}
    for (const row of rows) {
      const status = collection === 'categories' ? {} : { _status: 'published' }
      const doc = await payload.create({
        collection, locale: 'vi', context,
        data: { slug: row.slug, ...status, ...row.shared, ...row.vi } as never,
      })
      ids[row.slug] = doc.id as number
      for (const locale of ['en', 'zh'] as const)
        await payload.update({ collection, id: doc.id, locale, context, data: { ...status, ...row[locale] } as never })
    }
    return ids
  }

  const serviceIds = await addAll('services', services)
  await addAll('courses', courses)
  const cat = await addAll('categories', [postCategory])
  await addAll('posts', posts.map((p) => ({ ...p, shared: { category: cat[postCategory.slug], publishedAt: new Date().toISOString() } })))

  const doc = await payload.create({
    collection: 'documents', locale: 'vi', context, filePath: asset('imds-company-profile.pdf'),
    data: { category: 'profile', title: 'Hồ sơ năng lực iMDS', description: 'Giới thiệu công ty, giải pháp và lợi thế của iMDS.' },
  })
  await payload.update({ collection: 'documents', id: doc.id, locale: 'en', context, data: { title: 'iMDS company profile', description: 'Company overview, solutions and advantages.' } })
  await payload.update({ collection: 'documents', id: doc.id, locale: 'zh', context, data: { title: 'iMDS 公司简介', description: '公司概况、解决方案与优势。' } })

  for (const locale of locales) {
    const g = globalsData[locale]
    const { audiences, ...home } = g.home
    await payload.updateGlobal({
      slug: 'home', locale, context,
      data: { ...home, heroImage: hero, audiences: audiences.map(({ slug, ...a }) => ({ ...a, service: serviceIds[slug] })) },
    })
    await payload.updateGlobal({ slug: 'about', locale, context, data: { ...g.about, image: about } as never })
    await payload.updateGlobal({ slug: 'platform', locale, context, data: g.platform })
    await payload.updateGlobal({ slug: 'page-seo', locale, context, data: seo[locale] })
    await payload.updateGlobal({
      slug: 'settings', locale, context,
      data: {
        ...g.settings, fullName: 'Intelligent Management Development Solution', phone: '+84978963343', email: 'iMDSVietnam@gmail.com',
        mapQuery: '52 TT6 Khu đô thị Văn Phú, phường Kiến Hưng, Hà Nội',
      },
    })
  }
  payload.logger.info('Đã nạp xong nội dung mẫu.')
}
