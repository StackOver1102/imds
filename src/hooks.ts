import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

// Nội dung thay đổi trong admin thì làm mới toàn bộ trang đã lưu đệm.
const refresh = (context: Record<string, unknown>) => {
  if (context.skipRevalidate) return
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Chạy ngoài Next.js (ví dụ script dòng lệnh): không có bộ đệm để làm mới.
  }
}

export const revalidateDoc: CollectionAfterChangeHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}
export const revalidateDeleted: CollectionAfterDeleteHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  refresh(req.context)
  return doc
}
