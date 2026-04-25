export default function HeroCards() {
  return (
    <div className="flex flex-col md:flex-row gap-3 bg-purple-600 p-4 shrink-0">

      {/* Debit Card */}
      <div className="bg-green-100 rounded-2xl p-4 flex-1">
        <div className="flex gap-1 mb-3">
          <div className="w-7 h-5 bg-gray-800 rounded" />
          <div className="w-5 h-5 bg-gray-400 rounded-full -ml-1 opacity-60" />
        </div>
        <p className="text-[10px] text-gray-500 uppercase tracking-wider">Card Number</p>
        <p className="font-bold text-gray-800 text-base tracking-widest">3829 4820 4629 5025</p>
        <div className="flex gap-6 mt-3 text-[10px] text-gray-500">
          <div>
            <p>CARD HOLDER NAME</p>
            <p className="text-sm font-semibold text-gray-800">Anita Rose</p>
          </div>
          <div>
            <p>VALID THRU</p>
            <p className="text-sm font-semibold text-gray-800">09/17</p>
          </div>
        </div>
      </div>

      {/* Savings */}
      <div className="bg-orange-500 rounded-2xl p-4 flex-1 flex flex-col justify-center">
        <p className="text-white text-sm font-medium mb-3">Your Saving Status</p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center text-lg">📦</div>
          <div>
            <p className="text-white text-2xl font-bold">4.28%</p>
            <p className="text-white/80 text-xs">Your spending increased</p>
          </div>
        </div>
      </div>

      {/* Balance */}
      <div className="bg-teal-400 rounded-2xl p-4 flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <p className="text-teal-900 text-sm font-medium">Your Working Balance</p>
          <span className="text-teal-800 text-xs underline cursor-pointer">Saving Account</span>
        </div>
        <div>
          <p className="text-teal-950 text-2xl font-extrabold mt-2">PKR 9,250,000</p>
          <p className="text-teal-800 text-xs mt-1">PKR ▼</p>
        </div>
      </div>

    </div>
  )
}