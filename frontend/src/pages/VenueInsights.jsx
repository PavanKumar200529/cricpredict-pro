import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function VenueInsights() {
  const [stadiums, setStadiums] = useState([]);
  const [teams, setTeams] = useState([]);
  const [selectedStadiumId, setSelectedStadiumId] = useState('');
  const [team1Id, setTeam1Id] = useState('');
  const [team2Id, setTeam2Id] = useState('');
  const [headToHeadMatches, setHeadToHeadMatches] = useState([
    { date: 'Oct 29, 2023', venue: 'Lucknow', details: 'IND 229/9 | AUS 129/10', winner: 'IND', margin: '100 runs' },
    { date: 'Nov 10, 2022', venue: 'Adelaide', details: 'IND 168/6 | AUS 170/0', winner: 'AUS', margin: '10 wickets' },
    { date: 'July 17, 2022', venue: 'Manchester', details: 'AUS 259/10 | IND 261/5', winner: 'IND', margin: '5 wickets' }
  ]);

  // Load stadiums and teams
  useEffect(() => {
    const loadData = async () => {
      try {
        const [stadiumsRes, teamsRes] = await Promise.all([
          axios.get(`${API_BASE}/stadiums`),
          axios.get(`${API_BASE}/teams`)
        ]);
        setStadiums(stadiumsRes.data);
        setTeams(teamsRes.data);

        if (stadiumsRes.data.length > 0) {
          setSelectedStadiumId(stadiumsRes.data[0].id);
        }
        if (teamsRes.data.length >= 2) {
          const t1 = teamsRes.data.find(t => t.shortName === 'IND');
          const t2 = teamsRes.data.find(t => t.shortName === 'AUS');
          setTeam1Id(t1 ? t1.id : teamsRes.data[0].id);
          setTeam2Id(t2 ? t2.id : teamsRes.data[1].id);
        }
      } catch (err) {
        console.error("Error loading stadium/team data", err);
      }
    };
    loadData();
  }, []);

  const activeStadium = stadiums.find(s => s.id === parseInt(selectedStadiumId));
  const activeTeam1 = teams.find(t => t.id === parseInt(team1Id));
  const activeTeam2 = teams.find(t => t.id === parseInt(team2Id));

  // Mock historical scoring distribution data for Recharts
  const scoringDistribution = [
    { name: '100-140', freq: 12 },
    { name: '140-160', freq: 24 },
    { name: '160-180', freq: 48 },
    { name: '180-200', freq: 35 },
    { name: '200-220', freq: 18 },
    { name: '220+', freq: 8 },
  ];

  // Refresh recent matches based on selected teams
  useEffect(() => {
    if (activeTeam1 && activeTeam2) {
      setHeadToHeadMatches([
        { date: 'Oct 29, 2023', venue: 'Wankhede', details: `${activeTeam1.shortName} 229/9 | ${activeTeam2.shortName} 129/10`, winner: activeTeam1.shortName, margin: '100 runs' },
        { date: 'Nov 10, 2022', venue: 'Adelaide Oval', details: `${activeTeam1.shortName} 168/6 | ${activeTeam2.shortName} 170/0`, winner: activeTeam2.shortName, margin: '10 wickets' },
        { date: 'July 17, 2022', venue: 'Lord\'s', details: `${activeTeam2.shortName} 259/10 | ${activeTeam1.shortName} 261/5`, winner: activeTeam1.shortName, margin: '5 wickets' }
      ]);
    }
  }, [team1Id, team2Id]);  const exportCsvReport = () => {
    if (!activeStadium) return;

    const csvRows = [
      ["Parameter", "Value"],
      ["Report Name", "CricPredict Pro - Venue & H2H Intelligence Report"],
      ["Timestamp", new Date().toLocaleString()],
      ["Stadium", activeStadium.name],
      ["City", activeStadium.city],
      ["", ""],
      ["[Venue Historical Stats]", ""],
      ["Highest Score", activeStadium.highestScore],
      ["Lowest Score", activeStadium.lowestScore],
      ["Avg 1st Innings Score", activeStadium.avgFirstInningsScore],
      ["Avg 2nd Innings Score", activeStadium.avgSecondInningsScore],
      ["Win Bat First %", activeStadium.winPctBatFirst],
      ["Win Chasing %", activeStadium.winPctChasing],
      ["", ""],
      ["[Atmospheric & Surface Conditions]", ""],
      ["Rain Probability", "15%"],
      ["Target Projection at 20 Overs", activeStadium.avgFirstInningsScore],
      ["Pitch Behavior", "Surface displays characteristics of a batting friendly track. Minimal spinner turn predicted in first 10 overs."],
      ["", ""]
    ];

    if (activeTeam1 && activeTeam2) {
      csvRows.push(
        ["[Head-to-Head Comparison]", ""],
        ["Team A", activeTeam1.name],
        ["Team A ICC Rank", activeTeam1.iccRank],
        ["Team A Win Odds", activeTeam1.winPct + "%"],
        ["Team A Batting Strength", activeTeam1.battingStrength],
        ["Team A Bowling Strength", activeTeam1.bowlingStrength],
        ["Team A Chase Success", activeTeam1.averageChaseSuccess + "%"],
        ["Team A Form", activeTeam1.form],
        ["", ""],
        ["Team B", activeTeam2.name],
        ["Team B ICC Rank", activeTeam2.iccRank],
        ["Team B Win Odds", activeTeam2.winPct + "%"],
        ["Team B Batting Strength", activeTeam2.battingStrength],
        ["Team B Bowling Strength", activeTeam2.bowlingStrength],
        ["Team B Chase Success", activeTeam2.averageChaseSuccess + "%"],
        ["Team B Form", activeTeam2.form],
        ["", ""]
      );
    }

    csvRows.push(
      ["[Recent H2H Encounters]", ""],
      ["Date", "Venue", "Match Details", "Winner", "Margin"]
    );

    headToHeadMatches.forEach(m => {
      csvRows.push([m.date, m.venue, m.details, m.winner, m.margin]);
    });

    const csvContent = csvRows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "Venue_Intelligence_Report_" + activeStadium.name.replace(/\s+/g, "_") + "_" + Date.now() + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 500);
  };

  return (
    <div className="space-y-gutter">
      {/* Page Header */}
      <section className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">Venue Intelligence</h1>
            <p className="text-on-surface-variant max-w-xl">
              Deep dive into atmospheric conditions, surface topology, and historical data patterns for the world's most iconic grounds.
            </p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={exportCsvReport}
              className="bg-surface-container-high border border-white/10 px-6 py-3 rounded-lg font-label-caps text-label-caps text-on-surface hover:border-secondary-container transition-all"
            >
              EXPORT CSV REPORT
            </button>
            <button className="bg-secondary-container text-on-secondary-container px-6 py-3 rounded-lg font-label-caps text-label-caps font-bold hover:brightness-110 active:scale-95 transition-all">
              REFRESH FEED
            </button>
          </div>
        </div>

        {/* Stadium Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter">
          {stadiums.map((stadium) => {
            const isSelected = stadium.id === parseInt(selectedStadiumId);
            return (
              <div 
                key={stadium.id}
                onClick={() => setSelectedStadiumId(stadium.id)}
                className={`glass-card rounded-xl p-4 overflow-hidden relative group cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-secondary-container border-2 shadow-[0_0_20px_rgba(0,210,255,0.15)] scale-[1.02]' 
                    : 'border-white/5 border'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-label-caps text-[10px] text-secondary-fixed-dim bg-secondary-container/20 px-2 py-0.5 rounded">
                      {stadium.city}
                    </span>
                    <h3 className="font-bold text-on-surface mt-2 text-sm">{stadium.name}</h3>
                  </div>
                  {isSelected && (
                    <span className="material-symbols-outlined text-secondary-fixed-dim text-xl">check_circle</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Venue Insights Dashboard */}
      {activeStadium && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-12">
          {/* Main Stats Column (8 cols) */}
          <div className="lg:col-span-8 space-y-gutter">
            <div className="glass-card rounded-xl p-card-padding">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">analytics</span> 
                  Venue Insights: {activeStadium.name}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-tertiary-fixed pulse-live"></span>
                  <span className="font-label-caps text-label-caps text-tertiary-fixed">Historical Confidence: 94%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
                <div className="bg-surface-container-low p-6 rounded-lg border-l-4 border-secondary-container glow-accent">
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-2">Highest Score</p>
                  <h4 className="font-display-lg text-4xl text-on-surface">
                    {activeStadium.highestScore}
                  </h4>
                  <p className="font-label-caps text-[10px] text-on-surface-variant mt-2">Maximum recorded</p>
                </div>
                
                <div className="bg-surface-container-low p-6 rounded-lg border-l-4 border-error">
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-2">Lowest Score</p>
                  <h4 className="font-display-lg text-4xl text-on-surface">
                    {activeStadium.lowestScore}
                  </h4>
                  <p className="font-label-caps text-[10px] text-on-surface-variant mt-2">Minimum recorded</p>
                </div>

                <div className="bg-surface-container-low p-6 rounded-lg border-l-4 border-tertiary">
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-2">Chase Success</p>
                  <h4 className="font-display-lg text-4xl text-on-surface">
                    {activeStadium.winPctChasing}%
                  </h4>
                  <p className="font-label-caps text-[10px] text-on-surface-variant mt-2">Winning % Batting Second</p>
                </div>
              </div>

              {/* Data Chart Area */}
              <div className="mt-8 h-56 relative rounded-lg border border-white/5 bg-gradient-to-r from-surface-container-lowest to-surface-container-low flex flex-col justify-between p-4 overflow-hidden">
                <p className="font-label-caps text-[10px] text-on-surface-variant z-10">Run Rate Distribution (Last 50 Matches)</p>
                <div className="flex-grow w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={scoringDistribution}>
                      <defs>
                        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#909096" fontSize={10} tickLine={false} />
                      <YAxis stroke="#909096" fontSize={10} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#161B2D', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                      />
                      <Area type="monotone" dataKey="freq" stroke="#00d2ff" strokeWidth={2} fillOpacity={1} fill="url(#scoreGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* DLS Live Predictor Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <div className="glass-card rounded-xl p-card-padding h-full flex flex-col justify-between">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6">DLS Live Projection</h3>
                <div className="space-y-6">
                  <div>
                    <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">Rain Probability</label>
                    <div className="w-full h-2 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-secondary-container w-[15%] shadow-[0_0_10px_rgba(0,210,255,0.5)]"></div>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-on-surface-variant">Low Risk</span>
                      <span className="text-xs text-secondary-container font-bold">15%</span>
                    </div>
                  </div>

                  <div className="bg-surface-container-high/50 p-4 rounded border border-white/5">
                    <p className="font-label-caps text-[10px] text-on-surface-variant mb-3 uppercase tracking-tighter">Target Projection at 20 Overs</p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display-lg text-3xl text-on-surface">
                        {activeStadium.avgFirstInningsScore}
                      </span>
                      <span className="text-secondary-fixed-dim font-bold text-sm">+/- 15 runs</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="text-xs text-on-surface-variant leading-relaxed p-4 bg-white/5 rounded-lg border border-white/5">
                  <span className="font-bold text-on-surface">PITCH BEHAVIOR:</span> Surface displays characteristics of a batting friendly track. Minimal spinner turn predicted in first 10 overs.
                </div>
                <button 
                  onClick={exportCsvReport}
                  className="w-full bg-transparent border border-secondary-container/50 text-secondary-container font-bold py-3 rounded hover:bg-secondary-container/10 transition-colors active:scale-95"
                >
                  Generate Full Venue Report
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Head-to-Head Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">Head-to-Head Team Comparison</h2>
          <div className="flex gap-4 items-center">
            <select 
              value={team1Id} 
              onChange={(e) => setTeam1Id(e.target.value)}
              className="bg-surface-container-high border-none rounded-lg text-xs font-label-caps p-2 focus:ring-1 focus:ring-secondary-container"
            >
              {teams.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
            <span className="text-on-surface-variant font-bold">VS</span>
            <select 
              value={team2Id} 
              onChange={(e) => setTeam2Id(e.target.value)}
              className="bg-surface-container-high border-none rounded-lg text-xs font-label-caps p-2 focus:ring-1 focus:ring-secondary-container"
            >
              {teams.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {/* Team 1 Card */}
          {activeTeam1 && (
            <div className="glass-card rounded-xl p-card-padding relative overflow-hidden border-l-4 border-secondary-container">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded bg-[#002B7F] flex items-center justify-center text-white font-bold text-2xl border border-white/10">
                    {activeTeam1.shortName}
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface">{activeTeam1.name}</h3>
                    <p className="font-label-caps text-label-caps text-secondary-fixed-dim">Rank: #{activeTeam1.iccRank} ICC Rank</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block">Predictive Win Odds</span>
                  <span className="font-display-lg text-3xl text-on-surface">{activeTeam1.winPct}%</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Batting Strength</span>
                    <span className="text-on-surface font-bold">{activeTeam1.battingStrength}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-container" style={{ width: `${activeTeam1.battingStrength}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Bowling Strength</span>
                    <span className="text-on-surface font-bold">{activeTeam1.bowlingStrength}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-container" style={{ width: `${activeTeam1.bowlingStrength}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Chase Success Rate</span>
                    <span className="text-on-surface font-bold">{activeTeam1.averageChaseSuccess}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-secondary-container" style={{ width: `${activeTeam1.averageChaseSuccess}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Form Row */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="font-label-caps text-label-caps text-on-surface-variant mb-4">Last 10 Matches Form</p>
                <div className="flex gap-2">
                  {activeTeam1.form.split(',').map((f, i) => (
                    <div 
                      key={i} 
                      className={`w-8 h-8 rounded flex items-center justify-center font-bold text-xs border ${
                        f === 'W' 
                          ? 'bg-tertiary/20 text-tertiary border-tertiary/30' 
                          : 'bg-error/20 text-error border-error/30'
                      }`}
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Team 2 Card */}
          {activeTeam2 && (
            <div className="glass-card rounded-xl p-card-padding relative overflow-hidden border-l-4 border-primary">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded bg-[#CF081F] flex items-center justify-center text-white font-bold text-2xl border border-white/10">
                    {activeTeam2.shortName}
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-on-surface">{activeTeam2.name}</h3>
                    <p className="font-label-caps text-label-caps text-on-surface-variant opacity-70">Rank: #{activeTeam2.iccRank} ICC Rank</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-label-caps text-label-caps text-on-surface-variant block">Predictive Win Odds</span>
                  <span className="font-display-lg text-3xl text-on-surface">{activeTeam2.winPct}%</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Batting Strength</span>
                    <span className="text-on-surface font-bold">{activeTeam2.battingStrength}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${activeTeam2.battingStrength}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Bowling Strength</span>
                    <span className="text-on-surface font-bold">{activeTeam2.bowlingStrength}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${activeTeam2.bowlingStrength}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-on-surface-variant">Chase Success Rate</span>
                    <span className="text-on-surface font-bold">{activeTeam2.averageChaseSuccess}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${activeTeam2.averageChaseSuccess}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Form Row */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="font-label-caps text-label-caps text-on-surface-variant mb-4">Last 10 Matches Form</p>
                <div className="flex gap-2">
                  {activeTeam2.form.split(',').map((f, i) => (
                    <div 
                      key={i} 
                      className={`w-8 h-8 rounded flex items-center justify-center font-bold text-xs border ${
                        f === 'W' 
                          ? 'bg-tertiary/20 text-tertiary border-tertiary/30' 
                          : 'bg-error/20 text-error border-error/30'
                      }`}
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Recent head to head encounters table */}
      <section className="glass-card rounded-xl overflow-hidden mb-12">
        <div className="p-card-padding border-b border-white/5 flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">Recent Head-to-Head Encounters</h3>
          <select className="bg-surface-container-high border-none rounded-lg text-xs font-label-caps p-2 focus:ring-1 focus:ring-secondary-container">
            <option>All Formats</option>
            <option>T20 Only</option>
            <option>ODI Only</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-lowest/50 border-b border-white/5">
              <tr>
                <th className="p-4 font-label-caps text-label-caps text-on-surface-variant">Date</th>
                <th className="p-4 font-label-caps text-label-caps text-on-surface-variant">Venue</th>
                <th className="p-4 font-label-caps text-label-caps text-on-surface-variant">Match Details</th>
                <th className="p-4 font-label-caps text-label-caps text-on-surface-variant">Winner</th>
                <th className="p-4 font-label-caps text-label-caps text-on-surface-variant">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {headToHeadMatches.map((m, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">{m.date}</td>
                  <td className="p-4 font-semibold">{m.venue}</td>
                  <td className="p-4">{m.details}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      m.winner === 'IND' 
                        ? 'bg-tertiary/10 text-tertiary' 
                        : 'bg-secondary-container/10 text-secondary-container'
                    }`}>
                      {m.winner}
                    </span>
                  </td>
                  <td className="p-4">{m.margin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
