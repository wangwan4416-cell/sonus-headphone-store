import { IoSearch } from 'react-icons/io5'

interface Props {
  value: string
  onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative">
      <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={18} />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="搜索产品..."
        className="w-full bg-dark-card border border-dark-border pl-11 pr-4 py-3 text-white placeholder-dark-muted focus:border-gold/50 focus:outline-none transition-colors text-sm"
      />
    </div>
  )
}
