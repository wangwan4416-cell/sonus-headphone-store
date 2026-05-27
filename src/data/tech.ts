export interface TechSection {
  id: string; title: string; subtitle: string; description: string; image: string
  features: { title: string; content: string }[]
}

export const techSections: TechSection[] = [
  {
    id: 'planar-magnetic', title: '平板磁性驱动技术', subtitle: '重新定义声音的精度',
    description: '传统动圈单元使用音圈驱动锥形振膜，质量和惯性的限制导致瞬态响应不够理想。我们的平板磁性技术采用超薄聚酰亚胺振膜，表面覆盖精密蚀刻的导电线路，置于强力钕磁铁阵列之间。整个振膜表面均匀受力，实现接近零失真的活塞运动。',
    image: '',
    features: [
      { title: '零分割振动', content: '振膜整个表面同步运动，消除传统锥形振膜的盆分裂失真' },
      { title: '闪电瞬态', content: '振膜质量仅 0.02g，响应速度是传统动圈的 3 倍' },
      { title: '超宽频响', content: '4Hz-50kHz 的频率范围，远超人类听觉极限，保留所有谐波细节' },
    ],
  },
  {
    id: 'anc', title: '自适应降噪系统', subtitle: '在喧嚣中创造宁静',
    description: 'Sonus Pro 搭载的自适应 ANC 系统采用前馈+反馈双麦克风架构。外向麦克风捕获环境噪音，内向麦克风监测耳道内残余噪音，DSP 芯片实时计算反相声波。系统每秒进行 800 次环境分析，根据噪音变化自动调节降噪深度。',
    image: '',
    features: [
      { title: '双麦克风架构', content: '前馈+反馈结合，覆盖更宽频率范围的噪音' },
      { title: '自适应调节', content: '识别飞机、地铁、咖啡馆等场景，自动匹配最优降噪曲线' },
      { title: '低延迟处理', content: '从噪音采集到反相声波输出，延迟仅 2.5ms' },
    ],
  },
  {
    id: 'beryllium', title: '铍振膜技术', subtitle: '声学材料的巅峰',
    description: '铍是声学振膜的理想材料——密度仅为铝的 2/3，刚性却是铝的 4 倍。我们的纯铍振膜采用物理气相沉积工艺制造，厚度仅 40 微米。极高的刚性质量比意味着振膜在整个工作频率范围内保持完美的活塞运动。',
    image: '',
    features: [
      { title: '超高刚性比', content: '铍的声速是钛的 2 倍，铝的 3 倍，消除振膜形变' },
      { title: '超轻质量', content: '40μm 厚度，极低惯性实现闪电般的瞬态响应' },
      { title: '延伸至 45kHz', content: '远超 CD 音质的频率范围，完美适配高解析度音频' },
    ],
  },
  {
    id: 'acoustic-chamber', title: '精密声学腔体', subtitle: '每一个立方毫米都经过计算',
    description: '耳机的声学腔体决定了声音的底色。我们使用有限元分析软件对腔体进行建模，模拟声波在腔体内的传播、反射和吸收。通过调整腔体容积、阻尼材料和导流结构，精确控制频率响应曲线和声场表现。',
    image: '',
    features: [
      { title: 'FEA 仿真优化', content: '数千小时的计算机模拟，优化腔体声学特性' },
      { title: '精密阻尼', content: '特制声学阻尼材料，消除有害谐振而不影响动态' },
      { title: '调音一致性', content: '每对耳机的腔体公差控制在 ±0.05mm，确保声道匹配' },
    ],
  },
]

export const comparisonData = [
  { feature: '驱动技术', aurumX1: '100mm 平板磁性', sonusPro: '40mm 铍振膜', studioMk2: '50mm 铍振膜' },
  { feature: '类型', aurumX1: '开放式', sonusPro: '封闭式', studioMk2: '半开放式' },
  { feature: '频响范围', aurumX1: '4Hz-50kHz', sonusPro: '5Hz-40kHz', studioMk2: '3Hz-45kHz' },
  { feature: '降噪', aurumX1: '无', sonusPro: '自适应 ANC', studioMk2: '被动隔音' },
  { feature: '连接', aurumX1: '有线 (可换线)', sonusPro: '蓝牙 5.3 / 有线', studioMk2: '有线 (双线缆)' },
  { feature: '重量', aurumX1: '420g', sonusPro: '250g', studioMk2: '380g' },
  { feature: '适用场景', aurumX1: '家庭聆听/录音室', sonusPro: '通勤/旅行/办公', studioMk2: '录音/混音/母带' },
]
