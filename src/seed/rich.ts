type Block = string | string[]
const txt = (text: string) => ({ type: 'text', version: 1, text, format: 0, detail: 0, mode: 'normal', style: '' })
const node = (type: string, children: unknown[], extra = {}) => ({
  type, version: 1, children, direction: 'ltr', format: '', indent: 0, ...extra,
})

/** Chuỗi thường là đoạn văn, "# " là tiêu đề, mảng là danh sách. */
export const rich = (...blocks: Block[]) => ({
  root: node('root', blocks.map((b) =>
    Array.isArray(b)
      ? node('list', b.map((t, i) => node('listitem', [txt(t)], { value: i + 1 })), { listType: 'bullet', tag: 'ul', start: 1 })
      : b.startsWith('# ')
        ? node('heading', [txt(b.slice(2))], { tag: 'h2' })
        : node('paragraph', [txt(b)], { textFormat: 0, textStyle: '' }))),
}) as never
