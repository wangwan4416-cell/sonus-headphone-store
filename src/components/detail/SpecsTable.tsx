interface Props {
  specs: { label: string; value: string }[]
}

export default function SpecsTable({ specs }: Props) {
  return (
    <div className="border border-dark-border">
      {specs.map((spec, i) => (
        <div
          key={spec.label}
          className={`flex justify-between px-5 py-3 text-sm ${
            i % 2 === 0 ? 'bg-dark-card' : 'bg-dark'
          } ${i < specs.length - 1 ? 'border-b border-dark-border' : ''}`}
        >
          <span className="text-dark-muted">{spec.label}</span>
          <span className="text-white font-medium text-right">{spec.value}</span>
        </div>
      ))}
    </div>
  )
}
