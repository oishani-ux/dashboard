const transactions = [
  { name: 'Payment Sent to Shakir',  amount: '$560.00',    out: true },
  { name: 'Salary from Redwhale',    amount: '$12,200.00', out: false },
  { name: 'Money Sent to Wise.com',  amount: '$3,000.00',  out: true },
  { name: 'Purchased Macbook Pro',   amount: '$5,560.00',  out: true },
]

export default function LatestTransactions() {
  return (
    <div className="flex-1 bg-white p-4 overflow-y-auto border-r border-gray-100">
      <p className="font-semibold text-sm text-gray-800 mb-3">Latest Transactions</p>
      <p className="text-[11px] text-gray-400 mb-2">Mon, Mar 1</p>

      {transactions.map((t, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5 border-b border-gray-50">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">↔</div>
          <p className="text-sm text-gray-700">{t.name}</p>
          <p className={`ml-auto text-sm font-medium ${t.out ? 'text-orange-500' : 'text-gray-800'}`}>
            {t.amount}
          </p>
        </div>
      ))}
    </div>
  )
}