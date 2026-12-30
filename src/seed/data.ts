import { rich } from './rich'

export const services = [
  {
    slug: 'khu-cong-nghiep-sinh-thai', shared: { icon: 'factory', order: 1 },
    vi: {
      title: 'Khu công nghiệp sinh thái (EIP)',
      summary: 'Quy hoạch, chuyển đổi khu công nghiệp và phát triển mô hình kinh tế tuần hoàn.',
      highlights: [
        { title: 'Phát triển và chuyển đổi', text: 'Quy hoạch hạ tầng, tối ưu không gian và đồng hành chuyển đổi khu công nghiệp truyền thống sang khu công nghiệp sinh thái theo chuẩn quốc tế (UNIDO, World Bank, GIZ).' },
        { title: 'Tuần hoàn và cộng sinh', text: 'Triển khai kinh tế tuần hoàn, tư vấn cơ hội cộng sinh để doanh nghiệp dùng lại năng lượng dư và phụ phẩm của nhau.' },
        { title: 'Hỗ trợ tài chính', text: 'Kết nối và hỗ trợ tiếp cận vốn vay ưu đãi từ ngân hàng, quỹ đầu tư và tổ chức tài chính xanh.' },
      ],
    },
    en: {
      title: 'Eco-Industrial Park (EIP)',
      summary: 'Planning and transforming industrial parks, and developing circular economy models.',
      highlights: [
        { title: 'Development and transformation', text: 'Infrastructure planning, space optimisation and support in moving traditional industrial zones to international eco-industrial park standards (UNIDO, World Bank, GIZ).' },
        { title: 'Circularity and symbiosis', text: 'Implementing the circular economy and advising on symbiosis opportunities, so businesses can use each other’s surplus energy and by-products.' },
        { title: 'Financial support', text: 'Connecting you with preferential loans from banks, investment funds and green financial institutions.' },
      ],
    },
    zh: {
      title: '生态工业园区（EIP）',
      summary: '工业园区规划与转型，发展循环经济模式。',
      highlights: [
        { title: '开发与转型', text: '基础设施规划、空间优化，协助传统工业区按照国际标准（UNIDO、世界银行、GIZ）转型为生态工业园区。' },
        { title: '循环与共生', text: '实施循环经济，提供产业共生咨询，帮助企业相互利用余能和副产品。' },
        { title: '融资支持', text: '对接并协助获取银行、投资基金和绿色金融机构的优惠贷款。' },
      ],
    },
  },
  {
    slug: 'chien-luoc-esg-cong-nghe-4-0', shared: { icon: 'chart', order: 2 },
    vi: {
      title: 'Chiến lược ESG và công nghệ 4.0',
      summary: 'Số hóa dữ liệu bằng IoT và xây dựng báo cáo bền vững theo GRI, SASB.',
      highlights: [
        { title: 'Thu thập dữ liệu (IoT)', text: 'Tích hợp cảm biến trực tuyến, tự động thu thập dữ liệu môi trường và vận hành, tối ưu chi phí đầu tư ban đầu.' },
        { title: 'Đánh giá khoảng cách', text: 'Rà soát toàn diện mức độ tuân thủ ESG, xác định rủi ro và phần dữ liệu còn thiếu.' },
        { title: 'Báo cáo minh bạch', text: 'Lập báo cáo phát triển bền vững dựa trên dữ liệu thực tế và tiêu chuẩn quốc tế (GRI, SASB).' },
        { title: 'Thiết kế chiến lược', text: 'Xây dựng lộ trình ESG dài hạn phù hợp với thách thức riêng của từng doanh nghiệp và khu công nghiệp.' },
      ],
    },
    en: {
      title: 'ESG strategy and Industry 4.0',
      summary: 'Digitising data with IoT and producing sustainability reports to GRI and SASB.',
      highlights: [
        { title: 'Data collection (IoT)', text: 'Integrating online sensors to automate environmental and operational data collection while optimising initial investment.' },
        { title: 'Gap assessment', text: 'A comprehensive audit of ESG compliance that identifies risks and data gaps.' },
        { title: 'Transparent reporting', text: 'Sustainability reports based on actual data and international standards (GRI, SASB).' },
        { title: 'Tailored strategy', text: 'A long-term ESG roadmap suited to the specific challenges of each business and industrial park.' },
      ],
    },
    zh: {
      title: 'ESG 战略与工业 4.0',
      summary: '通过物联网实现数据数字化，按 GRI、SASB 编制可持续发展报告。',
      highlights: [
        { title: '数据采集（IoT）', text: '集成在线传感器，自动采集环境与运营数据，优化初始投资成本。' },
        { title: '差距评估', text: '全面审查 ESG 合规水平，识别风险与数据缺口。' },
        { title: '透明报告', text: '基于实际数据和国际标准（GRI、SASB）编制可持续发展报告。' },
        { title: '定制战略', text: '针对各企业和园区的具体挑战制定长期 ESG 路线图。' },
      ],
    },
  },
  {
    slug: 'tuan-thu-quoc-te-moi-truong', shared: { icon: 'shield', order: 3 },
    vi: {
      title: 'Tuân thủ quốc tế và môi trường',
      summary: 'Đáp ứng rào cản xanh của EU (CBAM, EUDR) và yêu cầu pháp lý trong nước.',
      highlights: [
        { section: 'Rào cản xanh quốc tế', title: 'Hỗ trợ chuyên môn', text: 'Hỗ trợ kỹ thuật và quy trình để đáp ứng các tiêu chuẩn khắt khe của Liên minh châu Âu.' },
        { section: 'Rào cản xanh quốc tế', title: 'Tư vấn CBAM', text: 'Tư vấn Cơ chế điều chỉnh biên giới carbon của Liên minh châu Âu.' },
        { section: 'Rào cản xanh quốc tế', title: 'Tuân thủ EUDR', text: 'Đáp ứng Quy định chống phá rừng của Liên minh châu Âu.' },
        { section: 'Hồ sơ môi trường trong nước', title: 'Đánh giá tác động và pháp lý', text: 'Lập báo cáo đánh giá tác động môi trường (ĐTM) và xin giấy phép môi trường.' },
        { section: 'Hồ sơ môi trường trong nước', title: 'Hồ sơ dự án', text: 'Lập báo cáo nghiên cứu khả thi, thiết kế cơ sở và hồ sơ kỹ thuật cho công trình bảo vệ môi trường.' },
        { section: 'Hồ sơ môi trường trong nước', title: 'Hiệu quả năng lượng', text: 'Kiểm toán năng lượng và giải pháp tiết kiệm trong vận hành.' },
      ],
    },
    en: {
      title: 'Global compliance and environment',
      summary: 'Meeting EU green barriers (CBAM, EUDR) and domestic legal requirements.',
      highlights: [
        { section: 'International green barriers', title: 'Expertise', text: 'Technical support and processes to meet stringent European Union standards.' },
        { section: 'International green barriers', title: 'CBAM consulting', text: 'Consulting on the European Union’s Carbon Border Adjustment Mechanism.' },
        { section: 'International green barriers', title: 'EUDR compliance', text: 'Meeting the European Union Deforestation Regulation.' },
        { section: 'Domestic environmental records', title: 'Assessment and licensing', text: 'Preparing Environmental Impact Assessment (EIA) reports and obtaining environmental licences.' },
        { section: 'Domestic environmental records', title: 'Project documentation', text: 'Feasibility studies, basic design and technical documentation for environmental protection works.' },
        { section: 'Domestic environmental records', title: 'Energy efficiency', text: 'Energy audits and operational saving solutions.' },
      ],
    },
    zh: {
      title: '全球合规与环境',
      summary: '应对欧盟绿色壁垒（CBAM、EUDR）及越南国内法规要求。',
      highlights: [
        { section: '国际绿色壁垒', title: '专业支持', text: '提供技术与流程支持，满足欧盟的严格标准。' },
        { section: '国际绿色壁垒', title: 'CBAM 咨询', text: '提供欧盟碳边境调节机制咨询。' },
        { section: '国际绿色壁垒', title: 'EUDR 合规', text: '满足欧盟零毁林法规的要求。' },
        { section: '国内环境文件', title: '环评与许可', text: '编制环境影响评价（EIA）报告，办理环境许可证。' },
        { section: '国内环境文件', title: '项目文件', text: '编制可行性研究报告、初步设计以及环保工程技术文件。' },
        { section: '国内环境文件', title: '能源效率', text: '能源审计与运营节能方案。' },
      ],
    },
  },
  {
    slug: 'quan-ly-carbon-nang-luc-xanh', shared: { icon: 'leaf', order: 4 },
    vi: {
      title: 'Quản lý carbon và năng lực xanh',
      summary: 'Kiểm kê khí nhà kính, tín chỉ carbon và đào tạo nhân lực chuyên sâu.',
      highlights: [
        { section: 'Công nghệ và khí nhà kính', title: 'Kiểm kê khí nhà kính', text: 'Xây dựng lộ trình chi tiết để giảm phát thải khí nhà kính.' },
        { section: 'Công nghệ và khí nhà kính', title: 'Tín chỉ carbon', text: 'Hỗ trợ phát triển và thương mại hóa dự án tín chỉ carbon.' },
        { section: 'Công nghệ và khí nhà kính', title: 'Ứng dụng BAT', text: 'Cập nhật và triển khai kỹ thuật tốt nhất hiện có (BAT) trong xử lý môi trường.' },
        { section: 'Nhân lực và đào tạo', title: 'Đào tạo chuyên sâu', text: 'Xử lý nước thải, khí thải, chất thải rắn và cập nhật xu hướng công nghệ.' },
        { section: 'Nhân lực và đào tạo', title: 'Vận hành khu công nghiệp sinh thái', text: 'Đào tạo thực hành về kinh tế tuần hoàn và cộng sinh công nghiệp.' },
        { section: 'Nhân lực và đào tạo', title: 'Cập nhật pháp luật', text: 'Giúp doanh nghiệp luôn nắm bắt và tuân thủ các văn bản pháp luật mới nhất.' },
      ],
    },
    en: {
      title: 'Carbon management and green capacity',
      summary: 'GHG inventory, carbon credits and in-depth workforce training.',
      highlights: [
        { section: 'Technology and greenhouse gas', title: 'GHG inventory', text: 'Developing an in-depth roadmap for greenhouse gas emission reduction.' },
        { section: 'Technology and greenhouse gas', title: 'Carbon credits', text: 'Supporting the development and commercialisation of carbon credit projects.' },
        { section: 'Technology and greenhouse gas', title: 'BAT application', text: 'Updating and deploying Best Available Techniques (BAT) in environmental treatment.' },
        { section: 'Human resources and training', title: 'Specialised training', text: 'Wastewater, exhaust gas and solid waste treatment, with technology trend updates.' },
        { section: 'Human resources and training', title: 'EIP operation', text: 'Practical training on the circular economy and industrial symbiosis.' },
        { section: 'Human resources and training', title: 'Legal updates', text: 'Ensuring businesses always understand and comply with the latest legal documents.' },
      ],
    },
    zh: {
      title: '碳管理与绿色能力建设',
      summary: '温室气体盘查、碳信用及专业人才培训。',
      highlights: [
        { section: '技术与温室气体', title: '温室气体盘查', text: '制定深入的温室气体减排路线图。' },
        { section: '技术与温室气体', title: '碳信用', text: '支持碳信用项目的开发与商业化。' },
        { section: '技术与温室气体', title: 'BAT 应用', text: '在环境治理中更新并应用最佳可行技术（BAT）。' },
        { section: '人力资源与培训', title: '专业培训', text: '废水、废气、固体废物处理及最新技术趋势。' },
        { section: '人力资源与培训', title: '生态工业园区运营', text: '循环经济与产业共生实务培训。' },
        { section: '人力资源与培训', title: '法规更新', text: '确保企业始终掌握并遵守最新法规文件。' },
      ],
    },
  },
]

export const courses = [
  {
    slug: 'xu-ly-nuoc-thai-khi-thai-chat-thai-ran', shared: { order: 1 },
    vi: { title: 'Xử lý nước thải, khí thải và chất thải rắn', summary: 'Đào tạo chuyên sâu về xử lý chất thải và cập nhật xu hướng công nghệ.', highlights: [{ title: 'Xử lý nước thải' }, { title: 'Xử lý khí thải' }, { title: 'Xử lý chất thải rắn' }, { title: 'Xu hướng công nghệ mới' }] },
    en: { title: 'Wastewater, exhaust gas and solid waste treatment', summary: 'Specialised training in waste treatment with technology trend updates.', highlights: [{ title: 'Wastewater treatment' }, { title: 'Exhaust gas treatment' }, { title: 'Solid waste treatment' }, { title: 'New technology trends' }] },
    zh: { title: '废水、废气与固体废物处理', summary: '废物处理专业培训，并介绍最新技术趋势。', highlights: [{ title: '废水处理' }, { title: '废气处理' }, { title: '固体废物处理' }, { title: '新技术趋势' }] },
  },
  {
    slug: 'van-hanh-khu-cong-nghiep-sinh-thai', shared: { order: 2 },
    vi: { title: 'Vận hành khu công nghiệp sinh thái', summary: 'Đào tạo thực hành về kinh tế tuần hoàn và cộng sinh công nghiệp.', highlights: [{ title: 'Kinh tế tuần hoàn' }, { title: 'Cộng sinh công nghiệp' }] },
    en: { title: 'Eco-industrial park operation', summary: 'Practical training on the circular economy and industrial symbiosis.', highlights: [{ title: 'Circular economy' }, { title: 'Industrial symbiosis' }] },
    zh: { title: '生态工业园区运营', summary: '循环经济与产业共生实务培训。', highlights: [{ title: '循环经济' }, { title: '产业共生' }] },
  },
  {
    slug: 'cap-nhat-phap-luat-moi-truong', shared: { order: 3 },
    vi: { title: 'Cập nhật pháp luật môi trường', summary: 'Giúp doanh nghiệp nắm bắt và tuân thủ các văn bản pháp luật mới nhất.', highlights: [{ title: 'Văn bản pháp luật mới' }, { title: 'Nghĩa vụ tuân thủ của doanh nghiệp' }] },
    en: { title: 'Environmental law updates', summary: 'Helping businesses understand and comply with the latest legal documents.', highlights: [{ title: 'New legal documents' }, { title: 'Compliance obligations for businesses' }] },
    zh: { title: '环境法规更新', summary: '帮助企业掌握并遵守最新法规文件。', highlights: [{ title: '最新法规文件' }, { title: '企业合规义务' }] },
  },
]

export const postCategory = {
  slug: 'kien-thuc', vi: { title: 'Kiến thức' }, en: { title: 'Knowledge' }, zh: { title: '知识' },
}

export const posts = [
  {
    slug: 'khu-cong-nghiep-sinh-thai-la-gi',
    vi: { title: 'Khu công nghiệp sinh thái là gì?', summary: 'Khác biệt so với khu công nghiệp truyền thống và những việc cần chuẩn bị khi chuyển đổi.', content: rich('Khu công nghiệp sinh thái là nơi các doanh nghiệp hợp tác để dùng tài nguyên hiệu quả hơn, giảm chất thải và chia sẻ hạ tầng.', '# Cộng sinh công nghiệp', 'Phụ phẩm hoặc năng lượng dư của nhà máy này có thể trở thành đầu vào của nhà máy khác. Ví dụ, hơi nước dư được cấp cho nhà máy bên cạnh, hoặc nước thải sau xử lý được tái sử dụng.', '# Bắt đầu từ đâu', ['Khảo sát dòng năng lượng, nước và vật liệu trong khu', 'Tìm các cặp doanh nghiệp có thể trao đổi với nhau', 'Đánh giá hiệu quả kinh tế và điều kiện pháp lý', 'Triển khai thử nghiệm trước khi mở rộng']) },
    en: { title: 'What is an eco-industrial park?', summary: 'How it differs from a traditional industrial park, and what to prepare for the transition.', content: rich('An eco-industrial park is a place where businesses cooperate to use resources more efficiently, reduce waste and share infrastructure.', '# Industrial symbiosis', 'One factory’s by-products or surplus energy can become another’s input. For example, surplus steam can supply a neighbouring plant, or treated wastewater can be reused.', '# Where to start', ['Survey energy, water and material flows across the park', 'Identify businesses that could exchange resources', 'Assess the economics and the legal conditions', 'Run a pilot before scaling up']) },
    zh: { title: '什么是生态工业园区？', summary: '与传统工业园区的区别，以及转型前的准备工作。', content: rich('在生态工业园区中，企业相互合作，更高效地利用资源、减少废物并共享基础设施。', '# 产业共生', '一家工厂的副产品或余能可以成为另一家工厂的投入。例如，将多余蒸汽供应给相邻工厂，或回用处理后的废水。', '# 从哪里开始', ['调查园区内的能源、水和物料流', '寻找可以交换资源的企业', '评估经济效益和法律条件', '先试点，再推广']) },
  },
  {
    slug: 'ba-pham-vi-phat-thai-khi-nha-kinh',
    vi: { title: 'Ba phạm vi phát thải trong kiểm kê khí nhà kính', summary: 'Phân biệt Phạm vi 1, 2 và 3 để xác định đúng dữ liệu cần thu thập.', content: rich('Theo GHG Protocol, phát thải của doanh nghiệp được chia thành ba phạm vi.', ['Phạm vi 1: phát thải trực tiếp từ nguồn doanh nghiệp sở hữu hoặc kiểm soát, như lò hơi và xe công ty', 'Phạm vi 2: phát thải gián tiếp từ điện, hơi, nhiệt hoặc làm mát mua về', 'Phạm vi 3: các phát thải gián tiếp khác trong chuỗi giá trị, như nguyên liệu, vận chuyển và sử dụng sản phẩm'], '# Chuẩn bị dữ liệu', 'Nên bắt đầu với hóa đơn điện, lượng nhiên liệu tiêu thụ và số liệu sản xuất. Ghi rõ nguồn dữ liệu để việc kiểm tra về sau thuận lợi.') },
    en: { title: 'The three scopes of a GHG inventory', summary: 'Tell Scopes 1, 2 and 3 apart so you collect the right data.', content: rich('Under the GHG Protocol, a company’s emissions fall into three scopes.', ['Scope 1: direct emissions from sources the company owns or controls, such as boilers and company vehicles', 'Scope 2: indirect emissions from purchased electricity, steam, heat or cooling', 'Scope 3: other indirect emissions in the value chain, such as materials, transport and product use'], '# Preparing your data', 'Start with electricity bills, fuel consumption and production figures. Record the source of each figure to make later verification easier.') },
    zh: { title: '温室气体盘查的三个范围', summary: '区分范围一、二、三，确定需要收集的数据。', content: rich('根据《温室气体核算体系》（GHG Protocol），企业排放分为三个范围。', ['范围一：企业拥有或控制的排放源产生的直接排放，如锅炉和公司车辆', '范围二：外购电力、蒸汽、热力或制冷产生的间接排放', '范围三：价值链中的其他间接排放，如原材料、运输和产品使用'], '# 准备数据', '建议从电费单、燃料消耗量和生产数据开始，并记录每项数据的来源，方便日后核查。') },
  },
  {
    slug: 'cbam-la-gi',
    vi: { title: 'CBAM là gì và ngành nào chịu ảnh hưởng?', summary: 'Tổng quan về Cơ chế điều chỉnh biên giới carbon của EU cho doanh nghiệp xuất khẩu.', content: rich('CBAM là cơ chế của Liên minh châu Âu nhằm áp chi phí carbon lên một số hàng hóa nhập khẩu, tương ứng với chi phí mà nhà sản xuất trong EU phải chịu.', '# Nhóm hàng ban đầu', ['Xi măng', 'Sắt thép', 'Nhôm', 'Phân bón', 'Điện', 'Hydro'], '# Doanh nghiệp xuất khẩu cần làm gì', 'Nghĩa vụ khai báo thuộc về nhà nhập khẩu tại EU, nhưng họ cần số liệu phát thải từ nhà sản xuất. Doanh nghiệp nên sớm xây dựng cách đo và lưu dữ liệu phát thải theo từng sản phẩm. Quy định có thể thay đổi, hãy kiểm tra văn bản mới nhất của EU trước khi áp dụng.') },
    en: { title: 'What is CBAM and which sectors are affected?', summary: 'An overview of the EU Carbon Border Adjustment Mechanism for exporters.', content: rich('CBAM is a European Union mechanism that puts a carbon cost on certain imported goods, comparable to the cost borne by producers inside the EU.', '# Initial product groups', ['Cement', 'Iron and steel', 'Aluminium', 'Fertilisers', 'Electricity', 'Hydrogen'], '# What exporters should do', 'The declaration duty lies with the EU importer, but importers need emissions data from producers. Set up a way to measure and store emissions data per product early. Rules can change, so check the latest EU texts before acting.') },
    zh: { title: '什么是 CBAM？哪些行业受影响？', summary: '面向出口企业的欧盟碳边境调节机制概述。', content: rich('CBAM 是欧盟对部分进口商品征收碳成本的机制，使其与欧盟境内生产商承担的成本相当。', '# 首批产品类别', ['水泥', '钢铁', '铝', '化肥', '电力', '氢'], '# 出口企业应做什么', '申报义务由欧盟进口商承担，但进口商需要生产商提供排放数据。企业应尽早建立按产品测量和保存排放数据的方法。法规可能变化，请以欧盟最新文件为准。') },
  },
]

export const globalsData = {
  vi: {
    home: {
      heroTitle: 'Kiến tạo tương\u00a0lai xanh và phát\u00a0triển bền\u00a0vững',
      heroText: 'iMDS đồng hành cùng khu công nghiệp và doanh nghiệp Việt Nam trong chuyển đổi xanh, với hơn 10 năm kinh nghiệm về môi trường, quản lý khu công nghiệp và phát triển dự án.',
      audienceTitle: 'Bạn đang cần gì?',
      audiences: [
        { title: 'Tôi quản lý khu công nghiệp', text: 'Chuyển đổi sang mô hình sinh thái và tiếp cận vốn xanh.', slug: 'khu-cong-nghiep-sinh-thai' },
        { title: 'Tôi xuất khẩu sang châu Âu', text: 'Đáp ứng CBAM, EUDR và hồ sơ môi trường.', slug: 'tuan-thu-quoc-te-moi-truong' },
        { title: 'Tôi cần báo cáo ESG', text: 'Số hóa dữ liệu và lập báo cáo theo GRI, SASB.', slug: 'chien-luoc-esg-cong-nghe-4-0' },
      ],
      servicesTitle: 'Hệ sinh thái giải pháp iMDS',
      servicesText: 'Bốn nhóm giải pháp nối tiếp nhau, từ tối ưu hạ tầng đến tuân thủ quốc tế.',
      advantageTitle: 'iMDS khác gì cách làm truyền thống?',
      advantages: [
        { criteria: 'Cách tiếp cận dự án', traditional: 'Giải pháp rời rạc, xử lý cục bộ.', imds: 'Hệ sinh thái tích hợp, giải quyết từ hạ tầng, công nghệ đến con người.' },
        { criteria: 'Thu thập và quản lý dữ liệu ESG', traditional: 'Thu thập thủ công, tốn thời gian, độ chính xác thấp.', imds: 'Tự động hóa bằng cảm biến IoT, dữ liệu minh bạch theo chuẩn GRI/SASB.' },
        { criteria: 'Năng lực triển khai', traditional: 'Thiên về lý thuyết.', imds: 'Hơn 10 năm thực tiễn, hiểu rõ đặc thù vận hành khu công nghiệp tại Việt Nam.' },
      ],
    },
    about: {
      title: 'Về iMDS Việt Nam',
      intro: 'Hơn 10 năm kinh nghiệm trong tư vấn môi trường, quản lý khu công nghiệp và phát triển dự án.',
      content: rich('iMDS Việt Nam được xây dựng bởi đội ngũ chuyên gia đầu ngành, có tầm nhìn chiến lược về chuyển đổi công nghiệp.', 'Chúng tôi vận hành theo mô hình quản trị tinh gọn, linh hoạt và hiệu quả, cam kết mang đến giải pháp tích hợp với chất lượng vượt trội và đồng hành cùng doanh nghiệp trên hành trình chuyển đổi xanh.'),
      nameMeaning: 'Giải pháp quản trị và phát triển thông minh.',
      pillars: [
        { title: 'Trí tuệ', icon: 'mind' },
        { title: 'Đổi mới sáng tạo', icon: 'idea' },
        { title: 'Chuyển đổi số', icon: 'network' },
        { title: 'Quản trị chiến lược', icon: 'target' },
        { title: 'Giải pháp thông minh', icon: 'leaf' },
      ],
      vision: 'Giữ vị trí dẫn đầu trong chuyển đổi công nghiệp bền vững, đóng góp trực tiếp vào mục tiêu tăng trưởng xanh và Net Zero của Việt Nam.',
      directions: [
        { title: 'Phát triển khu công nghiệp sinh thái', icon: 'factory' },
        { title: 'Thúc đẩy chuyển đổi xanh toàn diện', icon: 'leaf' },
        { title: 'Nâng cao năng lực thực thi ESG theo chuẩn quốc tế', icon: 'globe' },
      ],
      values: [
        { title: 'Trách nhiệm', subtitle: 'Trách nhiệm môi trường và xã hội', text: 'Đặt lợi ích sinh thái và cộng đồng làm trọng tâm của mọi hoạt động tư vấn.', icon: 'globe' },
        { title: 'Giá trị', subtitle: 'Nâng cao giá trị khách hàng', text: 'Đưa ra giải pháp thiết thực, tối ưu chi phí trung và dài hạn, nâng cao vị thế cạnh tranh.', icon: 'chart' },
        { title: 'Hệ sinh thái', subtitle: 'Phát triển hệ sinh thái xanh', text: 'Kết nối và xây dựng mạng lưới doanh nghiệp bền vững, cộng sinh cùng phát triển.', icon: 'people' },
        { title: 'Hiệu quả', subtitle: 'Thúc đẩy sản xuất sạch hơn', text: 'Ứng dụng công nghệ để tối ưu năng lượng, vật liệu và giảm thiểu triệt để phát thải.', icon: 'bolt' },
      ],
    },
    platform: { title: 'iMDS Platform', intro: 'Nền tảng số của iMDS đang được phát triển. Để lại thông tin để nhận tin khi ra mắt.', comingSoon: true },
    settings: { companyName: 'Công ty Cổ phần iMDS Việt Nam', slogan: 'Kiến tạo tương lai xanh và phát triển bền vững', address: 'Số 52 TT6 Khu đô thị Văn Phú, phường Kiến Hưng, Hà Nội' },
  },
  en: {
    home: {
      heroTitle: 'Building a green future and sustainable growth',
      heroText: 'iMDS partners with Vietnam’s industrial parks and businesses on their green transition, with 10+ years of experience in environmental consulting, industrial park management and project development.',
      audienceTitle: 'What do you need?',
      audiences: [
        { title: 'I manage an industrial park', text: 'Move to an eco-industrial model and access green finance.', slug: 'khu-cong-nghiep-sinh-thai' },
        { title: 'I export to Europe', text: 'Meet CBAM, EUDR and environmental documentation requirements.', slug: 'tuan-thu-quoc-te-moi-truong' },
        { title: 'I need ESG reporting', text: 'Digitise your data and report to GRI and SASB.', slug: 'chien-luoc-esg-cong-nghe-4-0' },
      ],
      servicesTitle: 'The iMDS solution ecosystem',
      servicesText: 'Four connected solution groups, from infrastructure optimisation to global compliance.',
      advantageTitle: 'How is iMDS different?',
      advantages: [
        { criteria: 'Project approach', traditional: 'Fragmented solutions, local troubleshooting.', imds: 'An integrated ecosystem that covers infrastructure, technology and people.' },
        { criteria: 'ESG data collection and management', traditional: 'Manual collection, time-consuming, low accuracy.', imds: 'Automated with IoT sensors, with transparent data to GRI/SASB standards.' },
        { criteria: 'Implementation capability', traditional: 'Inclined towards academic theory.', imds: '10+ years of practice and an understanding of how industrial parks operate in Vietnam.' },
      ],
    },
    about: {
      title: 'About iMDS Vietnam',
      intro: '10+ years of experience in environmental consulting, industrial park management and project development.',
      content: rich('iMDS Vietnam is built by a team of leading experts with a strategic vision for industrial transition.', 'We operate on a lean, agile and efficient management model, committed to delivering integrated solutions of superior quality and partnering with businesses on their green transition journey.'),
      pillars: [
        { title: 'Intelligence', icon: 'mind' },
        { title: 'Innovation', icon: 'idea' },
        { title: 'Digital transformation', icon: 'network' },
        { title: 'Strategic management', icon: 'target' },
        { title: 'Smart solutions', icon: 'leaf' },
      ],
      vision: 'A leading position in sustainable industrial transition, directly contributing to Vietnam’s green growth and Net Zero goals.',
      directions: [
        { title: 'Support the development of eco-industrial parks', icon: 'factory' },
        { title: 'Promote comprehensive green transformation', icon: 'leaf' },
        { title: 'Enhance ESG implementation capacity to international standards', icon: 'globe' },
      ],
      values: [
        { title: 'Responsibility', subtitle: 'Environmental and social responsibility', text: 'Placing ecological and community benefits at the core of all consulting activities.', icon: 'globe' },
        { title: 'Value', subtitle: 'Enhancing customer value', text: 'Practical solutions that optimise medium- to long-term costs and improve competitive position.', icon: 'chart' },
        { title: 'Ecosystem', subtitle: 'Developing a green ecosystem', text: 'Connecting and building a network of sustainable businesses that develop together.', icon: 'people' },
        { title: 'Efficiency', subtitle: 'Promoting cleaner production', text: 'Applying technology to optimise energy and materials and thoroughly minimise emissions.', icon: 'bolt' },
      ],
    },
    platform: { title: 'iMDS Platform', intro: 'The iMDS digital platform is in development. Leave your details to hear when it launches.', comingSoon: true },
    settings: { companyName: 'iMDS Vietnam Joint Stock Company', slogan: 'Building a green future and sustainable growth', address: 'No. 52 TT6, Van Phu Urban Area, Kien Hung Ward, Hanoi, Vietnam' },
  },
  zh: {
    home: {
      heroTitle: '共建绿色未来，推动可持续发展',
      heroText: 'iMDS 在环境咨询、工业园区管理和项目开发领域拥有十余年经验，陪伴越南工业园区和企业实现绿色转型。',
      audienceTitle: '您需要什么？',
      audiences: [
        { title: '我管理工业园区', text: '转型为生态园区，获取绿色融资。', slug: 'khu-cong-nghiep-sinh-thai' },
        { title: '我向欧洲出口', text: '满足 CBAM、EUDR 及环境文件要求。', slug: 'tuan-thu-quoc-te-moi-truong' },
        { title: '我需要 ESG 报告', text: '数据数字化，按 GRI、SASB 编制报告。', slug: 'chien-luoc-esg-cong-nghe-4-0' },
      ],
      servicesTitle: 'iMDS 解决方案生态',
      servicesText: '四大解决方案相互衔接，从基础设施优化到全球合规。',
      advantageTitle: 'iMDS 有何不同？',
      advantages: [
        { criteria: '项目方法', traditional: '方案零散，局部处理。', imds: '一体化生态，涵盖基础设施、技术和人才。' },
        { criteria: 'ESG 数据采集与管理', traditional: '人工采集，耗时且准确度低。', imds: '通过物联网传感器自动采集，数据透明，符合 GRI/SASB 标准。' },
        { criteria: '实施能力', traditional: '偏重学术理论。', imds: '十余年实践经验，熟悉越南工业园区的运营特点。' },
      ],
    },
    about: {
      title: '关于 iMDS 越南',
      intro: '在环境咨询、工业园区管理和项目开发领域拥有十余年经验。',
      content: rich('iMDS 越南由业内资深专家团队组建，对工业转型具有战略眼光。', '我们采用精益、敏捷、高效的管理模式，致力于提供高品质的一体化解决方案，陪伴企业走好绿色转型之路。'),
      nameMeaning: '智能管理与发展解决方案。',
      pillars: [
        { title: '智慧', icon: 'mind' },
        { title: '创新', icon: 'idea' },
        { title: '数字化转型', icon: 'network' },
        { title: '战略管理', icon: 'target' },
        { title: '智能解决方案', icon: 'leaf' },
      ],
      vision: '在可持续工业转型领域保持领先，直接助力越南实现绿色增长和净零目标。',
      directions: [
        { title: '支持生态工业园区发展', icon: 'factory' },
        { title: '推动全面绿色转型', icon: 'leaf' },
        { title: '按国际标准提升 ESG 实施能力', icon: 'globe' },
      ],
      values: [
        { title: '责任', subtitle: '环境与社会责任', text: '将生态和社区利益置于所有咨询活动的核心。', icon: 'globe' },
        { title: '价值', subtitle: '提升客户价值', text: '提供务实方案，优化中长期成本，提升竞争地位。', icon: 'chart' },
        { title: '生态', subtitle: '发展绿色生态', text: '连接并构建可持续企业网络，共生共赢。', icon: 'people' },
        { title: '效率', subtitle: '推动清洁生产', text: '运用技术优化能源和材料，最大限度减少排放。', icon: 'bolt' },
      ],
    },
    platform: { title: 'iMDS 平台', intro: 'iMDS 数字平台正在开发中。请留下联系方式，上线时我们会通知您。', comingSoon: true },
    settings: { companyName: 'iMDS 越南股份公司', slogan: '共建绿色未来，推动可持续发展', address: '越南河内市建兴坊文富新区 TT6-52 号' },
  },
}

const s = (title: string, description: string) => ({ title, description })
export const seo = {
  vi: {
    home: s('iMDS Việt Nam | Tư vấn ESG và khu công nghiệp sinh thái', 'iMDS tư vấn khu công nghiệp sinh thái, chiến lược ESG, CBAM, EUDR, kiểm kê khí nhà kính và đào tạo môi trường cho doanh nghiệp Việt Nam.'),
    about: s('Giới thiệu iMDS Việt Nam', 'Hơn 10 năm kinh nghiệm tư vấn môi trường, quản lý khu công nghiệp và phát triển dự án. Tìm hiểu định hướng và giá trị cốt lõi của iMDS.'),
    services: s('Dịch vụ tư vấn chuyển đổi xanh | iMDS', 'Bốn nhóm giải pháp: khu công nghiệp sinh thái, ESG và công nghệ 4.0, tuân thủ CBAM/EUDR, quản lý carbon và năng lực xanh.'),
    news: s('Tin tức và kiến thức ESG | iMDS', 'Kiến thức và cập nhật về ESG, CBAM, kiểm kê khí nhà kính và khu công nghiệp sinh thái.'),
    training: s('Đào tạo môi trường và khu công nghiệp | iMDS', 'Khóa học xử lý chất thải, vận hành khu công nghiệp sinh thái và cập nhật pháp luật môi trường.'),
    documents: s('Tài liệu ESG và môi trường | iMDS', 'Tải hồ sơ năng lực iMDS, tài liệu đào tạo, hướng dẫn và biểu mẫu về môi trường.'),
    platform: s('iMDS Platform', 'Nền tảng số của iMDS sắp ra mắt. Đăng ký để nhận thông tin sớm.'),
    contact: s('Liên hệ iMDS Việt Nam', 'Liên hệ iMDS tại Khu đô thị Văn Phú, Hà Nội để được tư vấn về ESG, CBAM và khu công nghiệp sinh thái.'),
  },
  en: {
    home: s('iMDS Vietnam | ESG and eco-industrial park consulting', 'iMDS advises on eco-industrial parks, ESG strategy, CBAM, EUDR, GHG inventory and environmental training for businesses in Vietnam.'),
    about: s('About iMDS Vietnam', '10+ years in environmental consulting, industrial park management and project development. See our direction and core values.'),
    services: s('Green transition consulting services | iMDS', 'Four solution groups: eco-industrial parks, ESG and Industry 4.0, CBAM/EUDR compliance, carbon management and green capacity.'),
    news: s('ESG news and knowledge | iMDS', 'Knowledge and updates on ESG, CBAM, GHG inventory and eco-industrial parks in Vietnam.'),
    training: s('Environmental and industrial park training | iMDS', 'Courses in waste treatment, eco-industrial park operation and environmental law updates.'),
    documents: s('ESG and environmental documents | iMDS', 'Download the iMDS company profile, training materials, guides and templates.'),
    platform: s('iMDS Platform', 'The iMDS digital platform is coming soon. Register to hear when it launches.'),
    contact: s('Contact iMDS Vietnam', 'Contact iMDS in Hanoi for advice on ESG, CBAM and eco-industrial parks in Vietnam.'),
  },
  zh: {
    home: s('iMDS 越南 | ESG 与生态工业园区咨询', 'iMDS 为越南企业提供生态工业园区、ESG 战略、CBAM、EUDR、温室气体盘查及环境培训服务。'),
    about: s('关于 iMDS 越南', '在环境咨询、工业园区管理和项目开发领域拥有十余年经验。了解我们的战略方向与核心价值观。'),
    services: s('绿色转型咨询服务 | iMDS', '四大解决方案：生态工业园区、ESG 与工业 4.0、CBAM/EUDR 合规、碳管理与绿色能力建设。'),
    news: s('ESG 新闻与知识 | iMDS', '关于 ESG、CBAM、温室气体盘查和生态工业园区的知识与动态。'),
    training: s('环境与工业园区培训 | iMDS', '废物处理、生态工业园区运营及环境法规更新课程。'),
    documents: s('ESG 与环境资料下载 | iMDS', '下载 iMDS 公司简介、培训资料、指南和模板。'),
    platform: s('iMDS 平台', 'iMDS 数字平台即将推出，欢迎登记以获取上线通知。'),
    contact: s('联系 iMDS 越南', '联系位于河内的 iMDS，咨询 ESG、CBAM 和越南生态工业园区相关服务。'),
  },
}
