// Từ ghép tiếng Việt hay gặp trong lĩnh vực của iMDS. Nối bằng dấu cách không ngắt
// để tiêu đề không xuống dòng giữa từ, ví dụ "quốc / tế".
const compounds = [
  'quốc tế', 'pháp luật', 'pháp lý', 'khí thải', 'nước thải', 'chất thải', 'phát thải', 'môi trường', 'công nghiệp', 'sinh thái',
  'tương lai', 'phát triển', 'bền vững', 'nhà kính', 'công nghệ', 'chiến lược', 'năng lực', 'năng lượng', 'quản lý', 'tuân thủ',
  'chuyển đổi', 'toàn diện', 'cập nhật', 'vận hành', 'phạm vi', 'kiểm kê', 'ảnh hưởng', 'doanh nghiệp', 'xuất khẩu', 'châu Âu',
  'Việt Nam', 'giải pháp', 'truyền thống', 'đào tạo', 'tài liệu', 'tài chính', 'tiêu chuẩn', 'kinh tế', 'tuần hoàn', 'cộng sinh',
]
const pattern = new RegExp(`(?<!\\p{L})(${compounds.join('|')})(?!\\p{L})`, 'giu')

export const bind = (text?: string | null) => (text ?? '').normalize('NFC').replace(pattern, (m) => m.replace(' ', '\u00a0'))
