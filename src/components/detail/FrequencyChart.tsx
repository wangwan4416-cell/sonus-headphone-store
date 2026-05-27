interface Props {
  data: { freq: number; db: number }[]
}

export default function FrequencyChart({ data }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="bg-dark-card border border-dark-border p-12 text-center text-dark-muted text-sm">
        该产品暂无频响曲线数据
      </div>
    )
  }

  const width = 600
  const height = 200
  const padding = 30
  const minDb = -10
  const maxDb = 10
  const minFreq = Math.log10(20)
  const maxFreq = Math.log10(50000)

  const xScale = (f: number) => padding + ((Math.log10(f) - minFreq) / (maxFreq - minFreq)) * (width - padding * 2)
  const yScale = (db: number) => padding + ((maxDb - db) / (maxDb - minDb)) * (height - padding * 2)

  const pathD = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xScale(d.freq)} ${yScale(d.db)}`).join(' ')

  return (
    <div className="bg-dark-card border border-dark-border p-6 overflow-x-auto">
      <h4 className="text-sm text-white font-medium mb-4">频率响应曲线</h4>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[600px] h-auto">
        {[-5, 0, 5].map(db => (
          <g key={db}>
            <line
              x1={padding} y1={yScale(db)} x2={width - padding} y2={yScale(db)}
              stroke={db === 0 ? '#d4af37' : '#2a2a2a'} strokeWidth={db === 0 ? 1 : 0.5}
            />
            <text x={padding - 8} y={yScale(db) + 4} fill="#888" fontSize="9" textAnchor="end">
              {db > 0 ? `+${db}` : `${db}`}dB
            </text>
          </g>
        ))}
        {[20, 100, 1000, 10000, 50000].map(f => (
          <text key={f} x={xScale(f)} y={height - 5} fill="#888" fontSize="9" textAnchor="middle">
            {f >= 1000 ? `${f / 1000}k` : f}Hz
          </text>
        ))}
        <path d={pathD} fill="none" stroke="#d4af37" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
