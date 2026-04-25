import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import HeroCards from './components/HeroCards'
import StatsRow from './components/StatsRow'
import LatestTransactions from './components/LatestTransactions'
import UpcomingTransactions from './components/UpcomingTransactions'

function App() {
  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">

      {/* Sidebar */}
      <Sidebar />

      {/* Right side */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />

        {/* Hero cards */}
        <HeroCards />

        {/* Stats */}
        <StatsRow />

        {/* Bottom: Transactions */}
        <div className="flex flex-1 overflow-hidden">
          <LatestTransactions />
          <UpcomingTransactions />
        </div>
      </div>

    </div>
  )
}

export default App