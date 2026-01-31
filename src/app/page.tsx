import { createClient } from '@/utils/supabase/server';

export default async function Dashboard() {
  const supabase = createClient();
  const { data: miners } = await supabase.from('top_miners').select('*');

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 p-8">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] pointer-events-none" />

      <header className="mb-12 relative z-10">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
          Quai Network Analytics
        </h1>
        <p className="text-slate-400 mt-2">Real-time performance monitoring & miner leaderboard</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {/* Main Leaderboard Card */}
        <div className="md:col-span-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-blue-500 rounded-full" />
            Top Performance Miners
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-y-3">
              <thead>
                <tr className="text-slate-500 text-sm uppercase tracking-wider">
                  <th className="px-4 pb-2">Miner Address</th>
                  <th className="px-4 pb-2">Hashrate</th>
                  <th className="px-4 pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {miners?.map((miner) => (
                  <tr key={miner.id} className="bg-white/[0.03] hover:bg-white/[0.08] transition-colors group">
                    <td className="px-4 py-4 rounded-l-xl font-mono text-blue-400">{miner.address.slice(0, 12)}...</td>
                    <td className="px-4 py-4 font-semibold">{miner.hashrate} TH/s</td>
                    <td className="px-4 py-4 rounded-r-xl text-green-400">● Active</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats Sidebar Card */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/20 backdrop-blur-md rounded-2xl p-6">
            <p className="text-slate-400 text-sm uppercase font-medium">Network Hashrate</p>
            <p className="text-3xl font-bold mt-1">42.8 PH/s</p>
          </div>
          <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6">
            <p className="text-slate-400 text-sm uppercase font-medium">Active Nodes</p>
            <p className="text-3xl font-bold mt-1 text-purple-400">1,204</p>
          </div>
        </div>
      </div>
    </div>
  );
}