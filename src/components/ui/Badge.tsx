interface BadgeProps {
  children: React.ReactNode
  variant?: 'gold' | 'default' | 'new' | 'sale'
}

const variants = {
  gold: 'bg-gold/20 text-gold',
  default: 'bg-dark-border text-dark-muted',
  new: 'bg-blue-500/20 text-blue-400',
  sale: 'bg-red-500/20 text-red-400',
}

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-block text-xs font-medium px-2 py-0.5 ${variants[variant]}`}>
      {children}
    </span>
  )
}
