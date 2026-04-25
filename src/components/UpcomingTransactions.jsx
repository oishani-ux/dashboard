const upcoming = [
  { name: 'Water Bill',           status: 'Unsuccessfully', amount: '− $280',  pos: false, bg: 'bg-blue-100',   icon: '💧' },
  { name: 'Income: Salary Oct',   status: 'Successfully',   amount: '+ $1200', pos: true,  bg: 'bg-pink-100',   icon: '💼' },
  { name: 'Electric Bill',        status: 'Successfully',   amount: '− $480',  pos: false, bg: 'bg-green-100',  icon: '⚡' },
  { name: 'Income: Jane transfers', status: 'Successfully', amount: '+ $500',  pos: true,  bg: 'bg-yellow-100', icon: '📋' },
  { name: 'Income: Jane transfers', status: 'Successfully', amount: '+ $500',  pos: true,  bg: 'bg-yellow-100', icon: '📋' },
]

export default function UpcomingTransactions() {
  return (
    <div className="w-72 bg-white p-4 overflow-y-auto shrink-0 hidden lg:block">
      <div className="flex justify-between items-center mb-3">
        <p className="font-semibold text-sm text-gray-800">Upcoming Transactions</p>
        <span className="text-xs text-purple-600 cursor-pointer">View All</span>
      </div>

      <p className="text-[11px] text-gray-400 mb-2">Today</p>
      {upcoming.slice(0, 1).map((t, i) => <TxnRow key={i} t={t} />)}

      <p className="text-[11px] text-gray-400 my-2">Tomorrow</p>
      {upcoming.slice(1).map((t, i) => <TxnRow key={i} t={t} />)}
    </div>
  )
}

function TxnRow({ t }) {
  return (
    <div className="flex items-center gap-2 py-2.5 border-b border-gray-50">
      <div className={`w-9 h-9 rounded-xl ${t.bg} flex items-center justify-center text-base shrink-0`}>{t.icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-800">{t.name}</p>
        <p className="text-[11px] text-gray-400">{t.status}</p>
      </div>
      <p className={`ml-auto text-sm font-medium ${t.pos ? 'text-green-600' : 'text-red-600'}`}>{t.amount}</p>
    </div>
  )
}