export interface Product {
  id: string
  name: string
  tagline: string
  category: 'over-ear' | 'in-ear' | 'wireless' | 'studio'
  price: number
  originalPrice?: number
  colors: string[]
  features: string[]
  specs: { label: string; value: string }[]
  frequencyResponse: { freq: number; db: number }[]
  description: string
  highlights: { title: string; content: string }[]
  rating: number
  reviewCount: number
  isNew: boolean
  isBestseller: boolean
}

export const products: Product[] = [
  {
    id: 'aurum-x1',
    name: 'Aurum X1',
    tagline: '参考级开放式平板磁性耳机',
    category: 'over-ear',
    price: 2999,
    colors: ['暗夜黑', '钛银灰'],
    features: ['平板磁性驱动单元', '开放式声学结构', '可换线设计', '记忆海绵耳罩'],
    specs: [
      { label: '驱动单元', value: '100mm 平板磁性' },
      { label: '频率响应', value: '4Hz - 50kHz' },
      { label: '阻抗', value: '38Ω' },
      { label: '灵敏度', value: '97dB/mW' },
      { label: '重量', value: '420g' },
      { label: '线缆', value: '2m 可拆卸 OCC 铜线' },
    ],
    frequencyResponse: Array.from({ length: 30 }, (_, i) => ({
      freq: Math.round(20 * Math.pow(10, (i * 2.3) / 30)),
      db: -5 + 5 * Math.sin(i * 0.4) + Math.random() * 2,
    })),
    description: 'Aurum X1 是我们旗舰级开放式平板磁性耳机。100mm 超大驱动单元带来无与伦比的瞬态响应和声场表现，从深沉的 4Hz 低频到水晶般清晰的 50kHz 超高频，每一丝细节都精准再现。',
    highlights: [
      { title: '平板磁性技术', content: '超薄振膜配合强力钕磁铁阵列，实现零失真音频还原' },
      { title: '开放式设计', content: '宽广自然的声场，让音乐如同在音乐厅中现场演奏' },
      { title: '精密工艺', content: '航空级铝合金框架，手工抛光不锈钢格栅' },
    ],
    rating: 4.8, reviewCount: 126, isNew: false, isBestseller: true,
  },
  {
    id: 'sonus-pro',
    name: 'Sonus Pro',
    tagline: '专业级无线降噪耳机',
    category: 'wireless',
    price: 2499, originalPrice: 2799,
    colors: ['暗夜黑', '极光银', '深空蓝'],
    features: ['自适应 ANC 降噪', '40小时续航', 'LDAC 高清传输', '多点连接'],
    specs: [
      { label: '驱动单元', value: '40mm 铍振膜动圈' },
      { label: '频率响应', value: '5Hz - 40kHz' },
      { label: '降噪', value: '自适应 ANC，-42dB' },
      { label: '续航', value: '40小时 (ANC开)' },
      { label: '蓝牙', value: '5.3, LDAC/aptX HD/AAC' },
      { label: '重量', value: '250g' },
    ],
    frequencyResponse: Array.from({ length: 30 }, (_, i) => ({
      freq: Math.round(20 * Math.pow(10, (i * 2.3) / 30)),
      db: -3 + 4 * Math.sin(i * 0.35) + Math.random() * 1.5,
    })),
    description: 'Sonus Pro 为追求极致安静的旅行者和专业人士打造。自适应 ANC 系统实时分析环境噪音并精确反相声波。',
    highlights: [
      { title: '自适应降噪', content: '每秒 800 次环境分析，智能调节降噪深度' },
      { title: '铍振膜单元', content: '超轻超硬的铍金属振膜，高频延伸至 40kHz' },
      { title: '全天续航', content: '40 小时无线聆听，快充 10 分钟使用 5 小时' },
    ],
    rating: 4.6, reviewCount: 89, isNew: true, isBestseller: false,
  },
  {
    id: 'aurum-iems',
    name: 'Aurum IEM-S',
    tagline: '入耳式舞台监听耳机',
    category: 'in-ear',
    price: 1599,
    colors: ['透明黑', '曜石金'],
    features: ['5 动铁单元', '3 路分频', '定制耳塞套', '可换线 MMCX'],
    specs: [
      { label: '驱动单元', value: '5 平衡动铁' },
      { label: '频率响应', value: '10Hz - 30kHz' },
      { label: '阻抗', value: '22Ω' },
      { label: '灵敏度', value: '112dB/mW' },
      { label: '隔音', value: '-26dB 被动降噪' },
      { label: '接口', value: 'MMCX 可换线' },
    ],
    frequencyResponse: Array.from({ length: 30 }, (_, i) => ({
      freq: Math.round(20 * Math.pow(10, (i * 2.3) / 30)),
      db: -2 + 3 * Math.sin(i * 0.45) + Math.random() * 1,
    })),
    description: 'Aurum IEM-S 专为专业音乐人和发烧友打造。5 颗定制平衡动铁单元配合三分频声学结构。',
    highlights: [
      { title: '5 动铁阵列', content: '独立的高中低频单元，精准的频率分配' },
      { title: '人体工学', content: '基于数千耳模数据设计，长时间佩戴无压力' },
      { title: '舞台级隔音', content: '-26dB 被动降噪，专注音乐不受干扰' },
    ],
    rating: 4.7, reviewCount: 64, isNew: false, isBestseller: false,
  },
  {
    id: 'studio-mk2',
    name: 'Studio Reference MK2',
    tagline: '录音室级参考监听耳机',
    category: 'studio',
    price: 3499,
    colors: ['哑光黑'],
    features: ['铍振膜动圈', '半开放式结构', '双线缆配置', '校准证书'],
    specs: [
      { label: '驱动单元', value: '50mm 铍振膜动圈' },
      { label: '频率响应', value: '3Hz - 45kHz' },
      { label: '阻抗', value: '300Ω' },
      { label: '灵敏度', value: '94dB/mW' },
      { label: '失真', value: '<0.05% THD' },
      { label: '重量', value: '380g' },
    ],
    frequencyResponse: Array.from({ length: 30 }, (_, i) => ({
      freq: Math.round(20 * Math.pow(10, (i * 2.3) / 30)),
      db: -1 + 1.5 * Math.sin(i * 0.3) + Math.random() * 0.8,
    })),
    description: 'Studio Reference MK2 是录音和混音工程师的理想工具。近乎完美的平坦频率响应和超低失真。',
    highlights: [
      { title: '参考级平坦', content: '±0.5dB 频率响应，忠实还原原始录音' },
      { title: '铍振膜', content: '50mm 纯铍振膜，极速瞬态响应' },
      { title: '精密配对', content: '每对耳机附带独立频响校准证书' },
    ],
    rating: 4.9, reviewCount: 42, isNew: false, isBestseller: false,
  },
  {
    id: 'aura-sport',
    name: 'Aura Sport',
    tagline: '运动真无线耳机',
    category: 'wireless',
    price: 1299, originalPrice: 1499,
    colors: ['暗夜绿', '烈焰橙', '极空黑'],
    features: ['IPX5 防水', '8小时单次续航', '耳翼锁定系统', '透明模式'],
    specs: [
      { label: '驱动单元', value: '10mm 石墨烯动圈' },
      { label: '频率响应', value: '10Hz - 25kHz' },
      { label: '防水等级', value: 'IPX5' },
      { label: '单次续航', value: '8小时 (共32小时)' },
      { label: '蓝牙', value: '5.3, AAC/SBC' },
      { label: '充电', value: 'USB-C + 无线充电' },
    ],
    frequencyResponse: Array.from({ length: 25 }, (_, i) => ({
      freq: Math.round(20 * Math.pow(10, (i * 2.3) / 25)),
      db: -2 + 6 * Math.sin(i * 0.5) + Math.random() * 2,
    })),
    description: 'Aura Sport 为运动而生。创新的耳翼锁定系统确保在高强度运动中稳固贴合。',
    highlights: [
      { title: '稳固锁定', content: '三重人体工学锁定点，跑步跳跃不脱落' },
      { title: '澎湃低音', content: '石墨烯振膜提供深沉有力的运动节奏' },
      { title: '全天候', content: 'IPX5 防水防汗，充电盒额外提供 24 小时' },
    ],
    rating: 4.4, reviewCount: 203, isNew: true, isBestseller: true,
  },
  {
    id: 'aurum-dac',
    name: 'Aurum DAC-1',
    tagline: '便携式高清解码耳放',
    category: 'studio',
    price: 899,
    colors: ['暗夜黑'],
    features: ['ESS Sabre DAC', '32bit/384kHz', 'DSD256', '4.4mm 平衡输出'],
    specs: [
      { label: 'DAC 芯片', value: 'ESS ES9038Q2M' },
      { label: '最高格式', value: '32bit/384kHz PCM, DSD256' },
      { label: '输出', value: '3.5mm SE + 4.4mm BAL' },
      { label: '信噪比', value: '128dB' },
      { label: '失真', value: '<0.0003% THD+N' },
      { label: '重量', value: '45g' },
    ],
    frequencyResponse: [],
    description: 'Aurum DAC-1 将桌面级解码能力装进口袋。ESS 旗舰 DAC 芯片配合全平衡放大电路。',
    highlights: [
      { title: '旗舰 DAC', content: 'ESS ES9038Q2M 提供录音室级别的数模转换' },
      { title: '平衡输出', content: '4.4mm 平衡口功率翻倍，声场更开阔' },
      { title: '超便携', content: '仅 45g，USB-C 即插即用，无需额外供电' },
    ],
    rating: 4.5, reviewCount: 78, isNew: false, isBestseller: false,
  },
]

export const categories = [
  { id: 'all', name: '全部' },
  { id: 'over-ear', name: '头戴式' },
  { id: 'in-ear', name: '入耳式' },
  { id: 'wireless', name: '无线' },
  { id: 'studio', name: '专业/配件' },
] as const
