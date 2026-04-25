const navItems = ['Dashboard', 'Transactions', 'Contacts', 'Features', 'Library']
const settingsItems = ['Base Wallet', 'My Contacts', 'Invoices', 'Schedules']

export default function Sidebar() {
  return (
    <div className="hidden md:flex flex-col w-52 bg-white border-r border-gray-100 py-5 shrink-0">

      {/* Logo */}
      <div className="px-5 mb-5 text-purple-600 font-bold text-base flex items-center gap-2">
        💠 Super Finti
      </div>

      {/* Main nav */}
      <p className="px-5 text-[10px] text-gray-400 uppercase tracking-widest mb-1">Main Navigation</p>
      {navItems.map((item, i) => (
        <div key={item}
          className={`flex items-center gap-2 px-5 py-2 text-sm cursor-pointer
            ${i === 0 ? 'bg-purple-50 text-purple-600 font-medium' : 'text-gray-500 hover:bg-purple-50 hover:text-purple-600'}`}>
          {item}
        </div>
      ))}

      {/* Settings nav */}
      <p className="px-5 text-[10px] text-gray-400 uppercase tracking-widest mt-4 mb-1">Settings & Schedules</p>
      {settingsItems.map(item => (
        <div key={item} className="flex items-center gap-2 px-5 py-2 text-sm text-gray-500 hover:bg-purple-50 hover:text-purple-600 cursor-pointer">
          {item}
        </div>
      ))}

      {/* Help box */}
      <div className="mx-3 mt-auto bg-amber-300 rounded-2xl p-4 text-center">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">?</div>
        <p className="text-xs font-semibold text-amber-900">Help Center</p>
        <p className="text-[10px] text-amber-800 my-1">Having trouble? Contact us for more questions.</p>
        <button className="bg-white text-amber-900 text-xs font-medium rounded-lg px-3 py-1.5 w-full mt-1">
          Go To Help Center
        </button>
      </div>

    </div>
  )
}