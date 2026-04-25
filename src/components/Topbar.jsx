export default function Topbar() {
  return (
    <div className="flex items-center bg-purple-600 px-5 h-14 gap-3 shrink-0">

      <input
        placeholder="Search..."
        className="bg-white/20 text-white placeholder-white/60 text-sm rounded-full px-4 py-1.5 outline-none w-40 md:w-52"
      />

      <div className="flex gap-4 ml-auto text-white/80 text-sm">
        <span className="cursor-pointer hover:text-white">Wallet</span>
        <span className="cursor-pointer hover:text-white">Invoices</span>
      </div>

      <div className="flex items-center gap-2 text-white text-sm ml-4">
        Hi, Shakir
        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center font-semibold text-xs">S</div>
      </div>

    </div>
  )
}