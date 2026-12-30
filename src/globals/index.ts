import type { Field, GlobalConfig } from 'payload'
import { anyone, isAdmin, isStaff } from '../access'
import { area, itemList, text } from '../fields'
import { revalidateGlobal } from '../hooks'

const hooks = { afterChange: [revalidateGlobal] }
const pageAccess = { read: anyone, update: isStaff }

const pageOptions = [
  { label: 'Trang chủ', value: 'home' },
  { label: 'Giới thiệu', value: 'about' },
  { label: 'Dịch vụ', value: 'services' },
  { label: 'Tin tức', value: 'news' },
  { label: 'Đào tạo', value: 'training' },
  { label: 'Tài liệu', value: 'documents' },
  { label: 'Platform', value: 'platform' },
  { label: 'Liên hệ', value: 'contact' },
  { label: 'Liên kết khác', value: 'custom' },
]

const linkFields: Field[] = [
  text('label', 'Tên hiển thị', { required: true }),
  {
    type: 'row',
    fields: [
      { name: 'page', type: 'select', label: 'Trang', options: pageOptions, required: true, defaultValue: 'home' },
      {
        name: 'url',
        type: 'text',
        label: 'Địa chỉ liên kết',
        admin: { condition: (_, s) => s?.page === 'custom' },
        validate: (v: unknown) =>
          !v || /^(https?:\/\/|\/(?!\/))/.test(String(v)) || 'Địa chỉ phải bắt đầu bằng https:// hoặc /',
      },
    ],
  },
]

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Trang chủ',
  admin: { group: 'Các trang' },
  access: pageAccess,
  hooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Banner',
          fields: [
            text('heroTitle', 'Tiêu đề lớn', { required: true }),
            area('heroText', 'Mô tả'),
            { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Ảnh banner' },
          ],
        },
        {
          label: 'Khách hàng',
          fields: [
            text('audienceTitle', 'Tiêu đề khối'),
            {
              name: 'audiences',
              type: 'array',
              label: 'Nhóm khách hàng',
              localized: true,
              fields: [
                { name: 'title', type: 'text', label: 'Nhóm', required: true },
                { name: 'text', type: 'textarea', label: 'Nhu cầu' },
                { name: 'service', type: 'relationship', relationTo: 'services', label: 'Dẫn tới dịch vụ' },
              ],
            },
          ],
        },
        {
          label: 'Giải pháp',
          fields: [text('servicesTitle', 'Tiêu đề khối'), area('servicesText', 'Mô tả')],
        },
        {
          label: 'Lợi thế',
          fields: [
            text('advantageTitle', 'Tiêu đề khối'),
            {
              name: 'advantages',
              type: 'array',
              label: 'Bảng so sánh',
              localized: true,
              fields: [
                { name: 'criteria', type: 'text', label: 'Tiêu chí', required: true },
                { name: 'traditional', type: 'textarea', label: 'Cách làm truyền thống' },
                { name: 'imds', type: 'textarea', label: 'iMDS' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const About: GlobalConfig = {
  slug: 'about',
  label: 'Giới thiệu',
  admin: { group: 'Các trang' },
  access: pageAccess,
  hooks,
  fields: [
    text('title', 'Tiêu đề trang', { required: true }),
    area('intro', 'Đoạn mở đầu'),
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Ảnh' },
    { name: 'content', type: 'richText', label: 'Nội dung', localized: true },
    text('nameMeaning', 'Ý nghĩa tên iMDS'),
    itemList('pillars', 'Các yếu tố dưới phần ý nghĩa tên', true),
    area('vision', 'Định hướng chiến lược'),
    itemList('directions', 'Các hướng trọng tâm', true),
    itemList('values', 'Giá trị cốt lõi', true, [{ name: 'subtitle', type: 'text', label: 'Dòng phụ' }]),
  ],
}

export const Platform: GlobalConfig = {
  slug: 'platform',
  label: 'Platform',
  admin: { group: 'Các trang' },
  access: pageAccess,
  hooks,
  fields: [
    text('title', 'Tiêu đề trang', { required: true }),
    area('intro', 'Mô tả'),
    { name: 'comingSoon', type: 'checkbox', label: 'Hiện nhãn "Sắp ra mắt"', defaultValue: true },
    { name: 'content', type: 'richText', label: 'Nội dung', localized: true },
  ],
}

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Menu',
  admin: { group: 'Các trang' },
  access: pageAccess,
  hooks,
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Mục menu',
      admin: { description: 'Để trống sẽ dùng menu mặc định. Mục "Dịch vụ" tự liệt kê các dịch vụ nếu không thêm mục con.' },
      fields: [
        ...linkFields,
        { name: 'children', type: 'array', label: 'Mục con', fields: linkFields },
      ],
    },
  ],
}

const seoPages = pageOptions.filter((p) => p.value !== 'custom')

export const PageSeo: GlobalConfig = {
  slug: 'page-seo',
  label: 'SEO các trang',
  admin: {
    group: 'SEO',
    description: 'SEO của từng dịch vụ, bài viết, khóa học nằm ngay trong mục đó.',
  },
  access: pageAccess,
  hooks,
  fields: seoPages.map(({ label, value }) => ({
    name: value,
    type: 'group',
    label,
    fields: [
      text('title', 'Tiêu đề SEO', { maxLength: 100, admin: { description: 'Nên dưới 60 ký tự.' } }),
      area('description', 'Mô tả SEO', { maxLength: 300, admin: { description: 'Nên 120–160 ký tự.' } }),
      { name: 'image', type: 'upload', relationTo: 'media', label: 'Ảnh khi chia sẻ' },
    ],
  })),
}

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Cài đặt chung',
  admin: { group: 'Hệ thống' },
  access: { read: anyone, update: isAdmin },
  hooks,
  fields: [
    text('companyName', 'Tên công ty', { required: true }),
    { name: 'fullName', type: 'text', label: 'Tên đầy đủ của iMDS (tiếng Anh)' },
    text('slogan', 'Khẩu hiệu'),
    text('address', 'Địa chỉ'),
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text', label: 'Điện thoại' },
        { name: 'email', type: 'email', label: 'Email' },
        { name: 'zalo', type: 'text', label: 'Số Zalo' },
      ],
    },
    { name: 'facebook', type: 'text', label: 'Trang Facebook (https://...)' },
    { name: 'linkedin', type: 'text', label: 'Trang LinkedIn (https://...)' },
    { name: 'mapQuery', type: 'text', label: 'Địa điểm trên Google Maps', admin: { description: 'Địa chỉ hoặc toạ độ.' } },
    {
      name: 'gaId',
      type: 'text',
      label: 'Mã Google Analytics',
      validate: (v: unknown) => !v || /^G-[A-Z0-9]+$/.test(String(v)) || 'Mã có dạng G-XXXXXXXXXX',
    },
    { name: 'gscCode', type: 'text', label: 'Mã xác minh Search Console', admin: { description: 'Chỉ dán phần trong content="...".' } },
  ],
}
