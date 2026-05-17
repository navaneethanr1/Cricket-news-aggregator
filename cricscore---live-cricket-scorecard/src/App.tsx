import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Info, MessageSquare, ListChecks, ChevronRight, Circle } from 'lucide-react';
import { MOCK_MATCHES } from './constants';
import { MatchStatus, MatchData } from './types';

export default function App() {
  const [matchStatus, setMatchStatus] = useState<MatchStatus>('Live');
  const [activeTab, setActiveTab] = useState<'Scorecard' | 'Commentary' | 'Info'>('Scorecard');
  const [matchData, setMatchData] = useState<MatchData>(MOCK_MATCHES.live);

  useEffect(() => {
    if (matchStatus === 'Live') {
      setMatchData(MOCK_MATCHES.live);
    } else if (matchStatus === 'Not Started') {
      setMatchData(MOCK_MATCHES.notStarted);
    } else {
      // For demo, Completed is just Live data but marked completed
      setMatchData({ ...MOCK_MATCHES.live, status: 'Completed' });
    }
  }, [matchStatus]);

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans text-[#1A1A1B]">
      {/* Top Navbar */}
      <nav className="bg-[#003366] text-white p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <Trophy className="w-6 h-6 text-[#FFD700]" />
            CRICSCORE
          </h1>
          <div className="flex gap-2">
            {(['Live', 'Not Started', 'Completed'] as MatchStatus[]).map((status) => (
              <button
                key={status}
                onClick={() => setMatchStatus(status)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                  matchStatus === status 
                    ? 'bg-white text-[#003366]' 
                    : 'bg-[#004080] text-white/70 hover:bg-[#0050A0]'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Match Header Card */}
        <section className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Match 30 • IPL 2024
                </p>
                <h2 className="text-lg font-bold">
                  {matchData.team1.name} vs {matchData.team2.name}
                </h2>
              </div>
              {matchData.status === 'Live' && (
                <div className="flex items-center gap-2 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                  <motion.div
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 bg-red-600 rounded-full"
                  />
                  <span className="text-xs font-bold text-red-600 uppercase">Live</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
                  {matchData.team1.shortName[0]}
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">
                    {matchData.team1.score || '0/0'}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium">
                    ({matchData.team1.overs || '0'} Overs)
                  </p>
                </div>
              </div>
              <div className="text-gray-300 text-2xl font-light italic">vs</div>
              <div className="flex items-center gap-4 flex-row-reverse">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
                  {matchData.team2.shortName[0]}
                </div>
                <div className="text-right">
                  <h3 className="text-2xl font-black tracking-tight text-gray-400">
                    {matchData.team2.score || 'Yet to bat'}
                  </h3>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <p className="text-sm font-semibold text-[#003366]">
                {matchData.status === 'Live' ? 'RCB opt to bat' : matchData.toss}
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-t border-gray-100 bg-gray-50">
            {[
              { id: 'Scorecard', icon: ListChecks },
              { id: 'Commentary', icon: MessageSquare },
              { id: 'Info', icon: Info },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-[#003366] text-[#003366] bg-white'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.id}
              </button>
            ))}
          </div>
        </section>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + matchStatus}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'Scorecard' && (
              <div className="space-y-4">
                {matchData.status === 'Not Started' ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    <TeamXI team={matchData.team1} color="bg-red-600" />
                    <TeamXI team={matchData.team2} color="bg-orange-500" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Batting Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                      <div className="bg-[#003366] text-white px-4 py-2 text-sm font-bold flex justify-between">
                        <span>Batting</span>
                        <span>{matchData.team1.name}</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-wider">
                            <tr>
                              <th className="px-4 py-3">Batter</th>
                              <th className="px-4 py-3 text-center">R</th>
                              <th className="px-4 py-3 text-center">B</th>
                              <th className="px-4 py-3 text-center">4s</th>
                              <th className="px-4 py-3 text-center">6s</th>
                              <th className="px-4 py-3 text-right">SR</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {matchData.battingStats.map((stat) => (
                              <tr key={stat.player.id} className={stat.isCurrent ? 'bg-green-50/50' : ''}>
                                <td className="px-4 py-3">
                                  <div className="flex items-center gap-2">
                                    {stat.isCurrent && (
                                      <Circle className="w-2 h-2 fill-green-500 text-green-500" />
                                    )}
                                    <div>
                                      <p className={`font-bold ${stat.isCurrent ? 'text-green-700' : 'text-gray-900'}`}>
                                        {stat.player.name}
                                        {stat.player.isCaptain && ' (c)'}
                                        {stat.player.isWicketKeeper && ' (wk)'}
                                      </p>
                                      {stat.isOut && (
                                        <p className="text-[10px] text-gray-400 font-medium italic">
                                          {stat.dismissal}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-center font-bold">{stat.runs}</td>
                                <td className="px-4 py-3 text-center text-gray-500">{stat.balls}</td>
                                <td className="px-4 py-3 text-center text-gray-500">{stat.fours}</td>
                                <td className="px-4 py-3 text-center text-gray-500">{stat.sixes}</td>
                                <td className="px-4 py-3 text-right text-gray-500 font-mono">{stat.strikeRate.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Yet to Bat */}
                    {matchData.yetToBat.length > 0 && (
                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Yet to Bat</h4>
                        <div className="flex flex-wrap gap-2">
                          {matchData.yetToBat.map((player) => (
                            <span key={player.id} className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                              {player.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bowling Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold flex justify-between">
                        <span>Bowling</span>
                        <span>{matchData.team2.name}</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-gray-50 text-gray-500 font-bold uppercase text-[10px] tracking-wider">
                            <tr>
                              <th className="px-4 py-3">Bowler</th>
                              <th className="px-4 py-3 text-center">O</th>
                              <th className="px-4 py-3 text-center">R</th>
                              <th className="px-4 py-3 text-center">W</th>
                              <th className="px-4 py-3 text-right">Econ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {matchData.bowlingStats.map((stat) => (
                              <tr key={stat.player.id}>
                                <td className="px-4 py-3 font-bold text-gray-900">
                                  {stat.player.name}
                                  {stat.player.isCaptain && ' (c)'}
                                </td>
                                <td className="px-4 py-3 text-center font-medium">{stat.overs}</td>
                                <td className="px-4 py-3 text-center text-gray-500">{stat.runs}</td>
                                <td className="px-4 py-3 text-center font-bold text-[#003366]">{stat.wickets}</td>
                                <td className="px-4 py-3 text-right text-gray-500 font-mono">{stat.economy.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Commentary' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex justify-between items-center">
                  <h3 className="font-bold text-sm">Live Commentary</h3>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Recent First</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {matchData.commentary.length > 0 ? (
                    matchData.commentary.map((comm, idx) => (
                      <div key={idx} className={`p-4 flex gap-4 ${comm.isWicket ? 'bg-red-50' : comm.isBoundary ? 'bg-blue-50' : ''}`}>
                        <div className="w-12 text-sm font-black text-gray-400 shrink-0">{comm.over}</div>
                        <div className="text-sm leading-relaxed">
                          {comm.isWicket && <span className="font-black text-red-600 mr-2 uppercase">Wicket!</span>}
                          {comm.isBoundary && <span className="font-black text-blue-600 mr-2 uppercase">Boundary!</span>}
                          {comm.text}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-12 text-center text-gray-400 italic text-sm">
                      No commentary available yet.
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'Info' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <InfoItem label="Match" value={`${matchData.team1.shortName} vs ${matchData.team2.shortName}`} />
                  <InfoItem label="Series" value="Indian Premier League 2024" />
                  <InfoItem label="Venue" value={matchData.venue} />
                  <InfoItem label="Toss" value={matchData.toss} />
                  <InfoItem label="Umpires" value="Nitin Menon, Richard Illingworth" />
                  <InfoItem label="Third Umpire" value="Chris Gaffaney" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

function TeamXI({ team, color }: { team: any; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className={`${color} text-white px-4 py-2 text-sm font-bold flex items-center gap-2`}>
        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-[10px]">
          {team.shortName[0]}
        </div>
        {team.name} XI
      </div>
      <div className="p-4 space-y-2">
        {team.playingXI.map((player: any, idx: number) => (
          <div key={player.id} className="flex items-center justify-between text-sm group">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-gray-300 w-4">{idx + 1}</span>
              <span className="font-semibold text-gray-700 group-hover:text-[#003366] transition-colors">
                {player.name}
                {player.isCaptain && <span className="text-[#003366] ml-1">(c)</span>}
                {player.isWicketKeeper && <span className="text-orange-500 ml-1">(wk)</span>}
              </span>
            </div>
            <ChevronRight className="w-3 h-3 text-gray-200 group-hover:text-gray-400 transition-colors" />
          </div>
        ))}
        <div className="pt-4 mt-4 border-t border-gray-50">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Bench</p>
          <p className="text-xs text-gray-500 font-medium">
            {team.bench.map((p: any) => p.name).join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-bold text-gray-800">{value}</p>
    </div>
  );
}
