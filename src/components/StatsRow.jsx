const stats = [
  { label: 'Spending By Week', value: '210k', change: '23k ↗', color: 'text-purple-600' },
  { label: 'Savings',          value: '185k', change: '45k ↗', color: 'text-indigo-600' },
  { label: 'Credit Card Spendings', value: '124k', change: '29k ↗', color: 'text-teal-600' },
]

export default function StatsRow() {
  return (
    <div className="flex divide-x divide-gray-100 border-t border-gray-100 bg-white shrink-0">
      {stats.map(s => (
        <div key={s.label} className="flex-1 px-4 py-3">
          <p className="text-[11px] text-gray-400">{s.label}</p>
          <p className={`text-xl font-bold ${s.color}`}>
            {s.value} <span className="text-xs text-green-500">{s.change}</span>
          </p>
          <p className="text-[11px] text-gray-400">Current Month</p>
          {/* Mini bar chart visual */}
          <div className="flex items-end gap-1 h-8 mt-1">
            {[20, 14, 28, 36, 22, 16, 10].map((h, i) => (
              <div key={i} style={{ height: h }} className={`w-2 rounded-t ${i === 3 ? 'bg-purple-500' : 'bg-gray-200'}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}