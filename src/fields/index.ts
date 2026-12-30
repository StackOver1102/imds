import type { Field } from 'payload'

export const slugify = (s: string) =>
  s
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const slugField: Field = {
  name: 'slug',
  type: 'text',
  label: 'Đường dẫn (slug)',
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Để trống sẽ tự tạo từ tiêu đề tiếng Việt. Dùng chung cho cả 3 ngôn ngữ.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data, originalDoc }) => {
        const title = data?.title ?? originalDoc?.title
        const source = value || (typeof title === 'string' ? title : '')
        return slugify(String(source)) || (source ? `bai-${Date.now()}` : value)
      },
    ],
  },
}

export const iconOptions = [
  { label: 'Nhà máy', value: 'factory' },
  { label: 'Biểu đồ', value: 'chart' },
  { label: 'Khiên bảo vệ', value: 'shield' },
  { label: 'Lá cây', value: 'leaf' },
  { label: 'Tuần hoàn', value: 'recycle' },
  { label: 'Con người', value: 'people' },
  { label: 'Quả địa cầu', value: 'globe' },
  { label: 'Tia năng lượng', value: 'bolt' },
  { label: 'Trí tuệ', value: 'mind' },
  { label: 'Bóng đèn ý tưởng', value: 'idea' },
  { label: 'Mạng kết nối', value: 'network' },
  { label: 'Mục tiêu', value: 'target' },
]

export const text = (name: string, label: string, extra: object = {}): Field =>
  ({ name, type: 'text', label, localized: true, ...extra }) as Field
export const area = (name: string, label: string, extra: object = {}): Field =>
  ({ name, type: 'textarea', label, localized: true, ...extra }) as Field

/** Danh sách tiêu đề + mô tả, mỗi ngôn ngữ có danh sách riêng. */
export const itemList = (name: string, label: string, withIcon = false, extra: Field[] = []): Field => ({
  name,
  type: 'array',
  label,
  labels: { singular: 'Mục', plural: 'Mục' },
  localized: true,
  fields: [
    { name: 'title', type: 'text', label: 'Tiêu đề', required: true },
    ...extra,
    { name: 'text', type: 'textarea', label: 'Mô tả' },
    ...(withIcon
      ? [{ name: 'icon', type: 'select', label: 'Biểu tượng', options: iconOptions } as Field]
      : []),
  ],
})
