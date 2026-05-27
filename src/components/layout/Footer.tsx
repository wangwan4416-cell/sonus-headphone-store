import { Link } from 'react-router-dom'

const footerLinks = [
  {
    title: '产品',
    links: [
      { to: '/products', label: '全部产品' },
      { to: '/products?category=over-ear', label: '头戴式' },
      { to: '/products?category=in-ear', label: '入耳式' },
      { to: '/products?category=wireless', label: '无线耳机' },
    ],
  },
  {
    title: '支持',
    links: [
      { to: '/about', label: '关于我们' },
      { to: '/about#faq', label: '常见问题' },
      { to: '/about#contact', label: '联系我们' },
      { to: '/about#warranty', label: '保修政策' },
    ],
  },
  {
    title: '关注',
    links: [
      { to: '#', label: '微信公众号' },
      { to: '#', label: '微博' },
      { to: '#', label: 'Bilibili' },
      { to: '#', label: '小红书' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-xl font-bold tracking-widest text-gold">
              SONUS
            </Link>
            <p className="mt-4 text-sm text-dark-muted leading-relaxed">
              追求声音的极致之美。
              <br />
              每一副 SONUS 耳机都是精密工程与艺术设计的结晶。
            </p>
          </div>
          {footerLinks.map(group => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-dark-muted hover:text-gold transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-dark-muted">&copy; 2026 SONUS Audio. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-dark-muted">
            <span>隐私政策</span>
            <span>服务条款</span>
            <span>Cookie 设置</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
