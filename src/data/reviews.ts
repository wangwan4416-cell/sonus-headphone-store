export interface Review {
  id: string; productId: string; userName: string; rating: number
  title: string; content: string; date: string; verified: boolean
}

export const reviews: Review[] = [
  { id: 'r1', productId: 'aurum-x1', userName: '音乐制作人_Leo', rating: 5, title: '听过最真实的耳机', content: '声场难以置信，每个乐器的位置都清晰可辨。高频延伸自然不刺耳，低频有质感而不是量感。', date: '2026-04-15', verified: true },
  { id: 'r2', productId: 'aurum-x1', userName: '发烧友_老张', rating: 5, title: '平板磁性的魅力', content: '从动圈换到平板，完全是另一个世界。细节丰富但不累，听了 4 个小时也不觉得疲劳。', date: '2026-03-28', verified: true },
  { id: 'r3', productId: 'aurum-x1', userName: '音频工程师_Chen', rating: 4, title: '专业角度近乎完美', content: '频率响应非常平坦，适合做参考监听。开放式设计注定了不适合嘈杂环境使用。', date: '2026-03-10', verified: true },
  { id: 'r4', productId: 'sonus-pro', userName: '常旅客_Ray', rating: 5, title: '长途飞行必备', content: 'ANC 降噪效果惊人，引擎声几乎完全消失。40 小时续航让我从上海飞到纽约全程不用充电。', date: '2026-04-20', verified: true },
  { id: 'r5', productId: 'sonus-pro', userName: '程序员_小王', rating: 4, title: '降噪好，音质也不错', content: '在开放办公室使用，同事的键盘声完全听不到了。音质在无线耳机里算第一梯队。', date: '2026-04-05', verified: false },
  { id: 'r6', productId: 'aurum-iems', userName: '乐手_大鹏', rating: 5, title: '舞台监听神器', content: '5 动铁的分频做得非常好，低频有力但不糊，中频人声靠前，高频清晰不刺。', date: '2026-02-18', verified: true },
  { id: 'r7', productId: 'studio-mk2', userName: '录音师_林', rating: 5, title: '名副其实的参考级', content: '附带的校准证书显示左右声道匹配度极高。声音中性无染色，做混音决策非常可靠。', date: '2026-01-22', verified: true },
  { id: 'r8', productId: 'aura-sport', userName: '跑者_Max', rating: 5, title: '跑步再也没掉过', content: '之前用的几款运动耳机跑 5 公里就开始松，Aura Sport 的耳翼设计真的绝了。', date: '2026-05-01', verified: true },
  { id: 'r9', productId: 'aura-sport', userName: '健身爱好者_Jay', rating: 4, title: '健身房好搭档', content: 'IPX5 防水没问题，举铁时出汗很多也没影响。透明模式在户外跑步很实用。', date: '2026-04-12', verified: false },
  { id: 'r10', productId: 'aurum-dac', userName: 'HIFI玩家_小陈', rating: 5, title: '小尾巴的最佳选择', content: '推力充沛，配 Studio MK2 也推得像模像样。4.4 平衡口声场明显比 3.5 大一圈。', date: '2026-03-05', verified: true },
]

export function getReviewsByProduct(productId: string): Review[] {
  return reviews.filter(r => r.productId === productId)
}
