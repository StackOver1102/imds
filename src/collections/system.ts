import path from 'path'
import type { CollectionConfig } from 'payload'
import { anyone, isAdmin, isAdminField, isStaff, selfOrAdmin } from '../access'
import { revalidateDeleted, revalidateDoc } from '../hooks'

const uploads = (dir: string) => path.resolve(process.cwd(), 'uploads', dir)

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Tài khoản', plural: 'Tài khoản' },
  auth: { maxLoginAttempts: 6, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: 'email', group: 'Hệ thống', defaultColumns: ['name', 'email', 'role'] },
  access: {
    create: isAdmin,
    delete: isAdmin,
    read: selfOrAdmin,
    update: selfOrAdmin,
  },
  hooks: {
    beforeChange: [
      // Tài khoản đầu tiên luôn là Quản trị.
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', label: 'Họ tên' },
    {
      name: 'role',
      type: 'select',
      label: 'Quyền',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: { create: isAdminField, update: isAdminField },
      options: [
        { label: 'Quản trị', value: 'admin' },
        { label: 'Biên tập', value: 'editor' },
      ],
    },
  ],
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Hình ảnh', plural: 'Hình ảnh' },
  admin: { group: 'Nội dung' },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateDoc], afterDelete: [revalidateDeleted] },
  upload: {
    staticDir: uploads('media'),
    // Không nhận SVG vì có thể chứa mã độc.
    mimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif'],
    resizeOptions: { width: 2000, withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 90 } },
    imageSizes: [
      { name: 'thumb', width: 400 },
      // JPEG vì một số ứng dụng nhắn tin không hiện ảnh xem trước dạng WebP.
      { name: 'og', width: 1200, height: 630, formatOptions: { format: 'jpeg', options: { quality: 82 } } },
    ],
    adminThumbnail: 'thumb',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Mô tả ảnh (alt)',
      localized: true,
      required: true,
      admin: { description: 'Mô tả ngắn nội dung ảnh, tốt cho SEO và người khiếm thị.' },
    },
  ],
}

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Tài liệu', plural: 'Tài liệu' },
  admin: {
    useAsTitle: 'title',
    group: 'Đào tạo',
    defaultColumns: ['title', 'category', 'filename', 'updatedAt'],
  },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateDoc], afterDelete: [revalidateDeleted] },
  upload: {
    staticDir: uploads('documents'),
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ],
  },
  fields: [
    { name: 'title', type: 'text', label: 'Tên tài liệu', localized: true, required: true },
    { name: 'description', type: 'textarea', label: 'Mô tả', localized: true },
    {
      name: 'category',
      type: 'select',
      label: 'Nhóm',
      required: true,
      defaultValue: 'guide',
      options: [
        { label: 'Hồ sơ năng lực', value: 'profile' },
        { label: 'Tài liệu đào tạo', value: 'training' },
        { label: 'Hướng dẫn, biểu mẫu', value: 'guide' },
        { label: 'Văn bản pháp luật', value: 'legal' },
      ],
    },
  ],
}

export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: 'Liên hệ', plural: 'Khách liên hệ' },
  admin: {
    useAsTitle: 'name',
    group: 'Khách hàng',
    defaultColumns: ['name', 'type', 'phone', 'email', 'status', 'createdAt'],
  },
  // Khách gửi qua form của website, không mở API công khai.
  access: { read: isStaff, create: () => false, update: isStaff, delete: isAdmin },
  fields: [
    {
      name: 'status',
      type: 'select',
      label: 'Trạng thái',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Mới', value: 'new' },
        { label: 'Đang xử lý', value: 'open' },
        { label: 'Đã xong', value: 'done' },
      ],
    },
    {
      name: 'type',
      type: 'select',
      label: 'Loại yêu cầu',
      defaultValue: 'contact',
      admin: { readOnly: true },
      options: [
        { label: 'Tư vấn', value: 'contact' },
        { label: 'Đăng ký khóa học', value: 'course' },
        { label: 'Quan tâm Platform', value: 'platform' },
      ],
    },
    { name: 'name', type: 'text', label: 'Họ tên', required: true, admin: { readOnly: true } },
    { name: 'phone', type: 'text', label: 'Điện thoại', admin: { readOnly: true } },
    { name: 'email', type: 'email', label: 'Email', admin: { readOnly: true } },
    { name: 'company', type: 'text', label: 'Đơn vị', admin: { readOnly: true } },
    { name: 'message', type: 'textarea', label: 'Nội dung', admin: { readOnly: true } },
    {
      name: 'course',
      type: 'relationship',
      relationTo: 'courses',
      label: 'Khóa học',
      admin: { readOnly: true, condition: (d) => d?.type === 'course' },
    },
    { name: 'locale', type: 'text', label: 'Ngôn ngữ khách dùng', admin: { readOnly: true } },
    { name: 'note', type: 'textarea', label: 'Ghi chú nội bộ' },
  ],
}

const isPath = (v: unknown) =>
  /^\/(?!\/)/.test(String(v ?? '')) || 'Phải bắt đầu bằng một dấu /, ví dụ /tin-tuc/bai-cu'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Chuyển hướng 301', plural: 'Chuyển hướng 301' },
  admin: {
    useAsTitle: 'from',
    group: 'SEO',
    defaultColumns: ['from', 'to'],
    description: 'Dùng khi đổi đường dẫn bài viết, để link cũ vẫn mở được. Chỉ áp dụng khi địa chỉ cũ không còn trang.',
  },
  access: { read: isStaff, create: isStaff, update: isStaff, delete: isStaff },
  hooks: { afterChange: [revalidateDoc], afterDelete: [revalidateDeleted] },
  fields: [
    { name: 'from', type: 'text', label: 'Địa chỉ cũ', required: true, unique: true, index: true, validate: isPath },
    {
      name: 'to',
      type: 'text',
      label: 'Địa chỉ mới',
      required: true,
      validate: (v: unknown) => /^https?:\/\//.test(String(v ?? '')) || isPath(v),
    },
  ],
}
