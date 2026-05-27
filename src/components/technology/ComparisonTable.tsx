import { comparisonData } from '../../data/tech'

export default function ComparisonTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-dark-border">
            <th className="text-left py-3 px-4 text-dark-muted font-normal">特性</th>
            <th className="text-left py-3 px-4 text-gold font-normal">Aurum X1</th>
            <th className="text-left py-3 px-4 text-gold font-normal">Sonus Pro</th>
            <th className="text-left py-3 px-4 text-gold font-normal">Studio MK2</th>
          </tr>
        </thead>
        <tbody>
          {comparisonData.map((row, i) => (
            <tr key={row.feature} className={i % 2 === 0 ? 'bg-dark-card' : 'bg-dark'}>
              <td className="py-3 px-4 text-dark-muted">{row.feature}</td>
              <td className="py-3 px-4 text-white">{row.aurumX1}</td>
              <td className="py-3 px-4 text-white">{row.sonusPro}</td>
              <td className="py-3 px-4 text-white">{row.studioMk2}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
