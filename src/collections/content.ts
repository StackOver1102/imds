import type { CollectionConfig } from 'payload'
import { anyone, isStaff, publishedOrStaff } from '../access'
import { area, iconOptions, itemList, slugField, text } from '../fields'
import { revalidateDeleted, revalidateDoc } from '../hooks'

const base = {
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateDoc], afterDelete: [revalidateDeleted] },
  versions: { drafts: true, maxPerDoc: 20 },
} satisfies Partial<CollectionConfig>

const image = { name: 'image', type: 'upload', relationTo: 'media', label: 'Ảnh đại diện' } as const
const content = { name: 'content', type: 'richText', label: 'Nội dung', localized: true } as const

export const Services: CollectionConfig = {
  ...base,
  slug: 'services',
  labels: { singular: 'Dịch vụ', plural: 'Dịch vụ' },
  admin: { useAsTitle: 'title', group: 'Nội dung', defaultColumns: ['title', 'order', '_status'] },
  defaultSort: 'order',
  fields: [
    text('title', 'Tên dịch vụ', { required: true }),
    area('summary', 'Mô tả ngắn'),
    image,
    itemList('highlights', 'Hạng mục chính', false, [
      { name: 'section', type: 'text', label: 'Thuộc nhóm', admin: { description: 'Không bắt buộc. Các mục liền nhau có cùng tên nhóm sẽ hiện chung dưới một tiêu đề.' } },
    ]),
    content,
    slugField,
    { name: 'icon', type: 'select', label: 'Biểu tượng', options: iconOptions, defaultValue: 'leaf', admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', label: 'Thứ tự', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Chuyên mục', plural: 'Chuyên mục tin' },
  admin: { useAsTitle: 'title', group: 'Nội dung' },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: base.hooks,
  fields: [text('title', 'Tên chuyên mục', { required: true }), slugField],
}

export const Posts: CollectionConfig = {
  ...base,
  slug: 'posts',
  labels: { singular: 'Bài viết', plural: 'Tin tức' },
  admin: {
    useAsTitle: 'title',
    group: 'Nội dung',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    description: 'Bài chỉ hiện ở ngôn ngữ đã nhập tiêu đề. Đổi ngôn ngữ ở góc trên bên phải khi soạn.',
  },
  defaultSort: '-publishedAt',
  fields: [
    text('title', 'Tiêu đề', { required: true }),
    area('summary', 'Tóm tắt'),
    image,
    content,
    slugField,
    { name: 'category', type: 'relationship', relationTo: 'categories', label: 'Chuyên mục', admin: { position: 'sidebar' } },
    {
      name: 'publishedAt',
      type: 'date',
      label: 'Ngày đăng',
      index: true,
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar', date: { displayFormat: 'dd/MM/yyyy' } },
    },
  ],
}

export const Courses: CollectionConfig = {
  ...base,
  slug: 'courses',
  labels: { singular: 'Khóa học', plural: 'Khóa học' },
  admin: { useAsTitle: 'title', group: 'Đào tạo', defaultColumns: ['title', 'startDate', '_status'] },
  defaultSort: 'order',
  fields: [
    text('title', 'Tên khóa học', { required: true }),
    area('summary', 'Mô tả ngắn'),
    image,
    itemList('highlights', 'Nội dung chính'),
    content,
    slugField,
    { name: 'startDate', type: 'date', label: 'Ngày khai giảng', admin: { position: 'sidebar', date: { displayFormat: 'dd/MM/yyyy' } } },
    text('duration', 'Thời lượng', { admin: { position: 'sidebar' } }),
    text('location', 'Địa điểm / hình thức', { admin: { position: 'sidebar' } }),
    text('fee', 'Học phí', { admin: { position: 'sidebar' } }),
    { name: 'order', type: 'number', label: 'Thứ tự', defaultValue: 10, admin: { position: 'sidebar' } },
  ],
}
