import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function AdminPanel() {
  const [metrics, setMetrics] = useState({
    totalPredictions: 12450,
    activeUsers: 890,
    averageAccuracy: 92.0,
    matchesProcessed: 3
  });

  const [health, setHealth] = useState({
    database: 'ONLINE',
    externalApi: 'CONNECTED',
    computeEngine: 'OPTIMAL',
    latency: '42ms'
  });

  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [teamFilter, setTeamFilter] = useState('All');
  const [venueFilter, setVenueFilter] = useState('All');

  // Input states for New Team Form
  const [teamName, setTeamName] = useState('');
  const [teamShort, setTeamShort] = useState('');
  const [teamRank, setTeamRank] = useState(1);
  const [teamWinPct, setTeamWinPct] = useState(50.0);
  const [teamBatStr, setTeamBatStr] = useState(80);
  const [teamBowlStr, setTeamBowlStr] = useState(80);

  // Input states for New Stadium Form
  const [stadiumName, setStadiumName] = useState('');
  const [stadiumCity, setStadiumCity] = useState('');
  const [stadiumAvg1st, setStadiumAvg1st] = useState(160);
  const [stadiumAvg2nd, setStadiumAvg2nd] = useState(150);
  const [stadiumHighest, setStadiumHighest] = useState(210);
  const [stadiumLowest, setStadiumLowest] = useState(80);

  const [successMsg, setSuccessMsg] = useState('');

  // Load metrics, health, and history
  const loadAdminData = async () => {
    try {
      const [metricsRes, healthRes, historyRes] = await Promise.all([
        axios.get(`${API_BASE}/admin/metrics`),
        axios.get(`${API_BASE}/admin/health`),
        axios.get(`${API_BASE}/predictions/history`)
      ]);
      setMetrics(metricsRes.data);
      setHealth(healthRes.data);
      setHistory(historyRes.data);
      setFilteredHistory(historyRes.data);
    } catch (err) {
      console.error("Error loading admin dashboard details", err);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Filter history logic
  useEffect(() => {
    let result = history;
    if (teamFilter !== 'All') {
      result = result.filter(item => item.matchName.includes(teamFilter));
    }
    if (venueFilter !== 'All') {
      result = result.filter(item => item.venueName.includes(venueFilter));
    }
    setFilteredHistory(result);
  }, [teamFilter, venueFilter, history]);

  // Handle Team submission
  const handleAddTeam = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: teamName,
        shortName: teamShort,
        iccRank: parseInt(teamRank),
        winPct: parseFloat(teamWinPct),
        battingStrength: parseInt(teamBatStr),
        bowlingStrength: parseInt(teamBowlStr),
        averageScore: 165,
        averageChaseSuccess: 50.0,
        matchesPlayed: 10,
        wins: 5,
        losses: 5,
        form: 'W,L,W,L,W,L,W,L,W,L',
        logoUrl: 'DEFAULT_LOGO'
      };
      await axios.post(`${API_BASE}/admin/teams`, payload);
      setSuccessMsg('Team added successfully!');
      setTeamName('');
      setTeamShort('');
      setTeamRank(1);
      setTeamWinPct(50.0);
      setTeamBatStr(80);
      setTeamBowlStr(80);
      loadAdminData();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      console.error("Error adding team", err);
    }
  };

  // Handle Stadium submission
  const handleAddStadium = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: stadiumName,
        city: stadiumCity,
        avgFirstInningsScore: parseInt(stadiumAvg1st),
        avgSecondInningsScore: parseInt(stadiumAvg2nd),
        highestScore: parseInt(stadiumHighest),
        lowestScore: parseInt(stadiumLowest),
        winPctBatFirst: 50.0,
        winPctChasing: 50.0,
        logoUrl: 'DEFAULT_IMAGE'
      };
      await axios.post(`${API_BASE}/admin/stadiums`, payload);
      setSuccessMsg('Stadium added successfully!');
      setStadiumName('');
      setStadiumCity('');
      setStadiumAvg1st(160);
      setStadiumAvg2nd(150);
      setStadiumHighest(210);
      setStadiumLowest(80);
      loadAdminData();
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      console.error("Error adding stadium", err);
    }
  };

  const exportHistoryCsv = () => {
    const csvRows = [
      ["Match Name", "Venue Name", "Current Score", "Current Overs", "Predicted Score Min", "Predicted Score Max", "Confidence Pct", "Status"]
    ];

    filteredHistory.forEach(item => {
      csvRows.push([
        item.matchName,
        item.venueName,
        item.currentScore,
        item.currentOvers,
        item.predictedScoreMin,
        item.predictedScoreMax,
        item.confidencePct,
        item.status
      ]);
    });

    const csvContent = csvRows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "Prediction_History_" + Date.now() + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 500);
  };

  return (
    <div className="space-y-gutter">
      {/* Hero Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="glass-card rounded-xl p-card-padding relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-secondary-container/20 transition-colors"></div>
          <p className="font-label-caps text-label-caps text-on-surface-variant/70 uppercase mb-2">Total Predictions</p>
          <div className="flex items-end gap-3">
            <h2 className="font-display-lg text-4xl text-on-surface font-bold">{metrics.totalPredictions}</h2>
            <span className="text-tertiary font-bold flex items-center mb-1 text-xs">
              <span className="material-symbols-outlined text-[18px]">trending_up</span> 8%
            </span>
          </div>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-secondary-container w-3/4 shadow-[0_0_8px_#00d2ff]"></div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-card-padding relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-secondary-container/20 transition-colors"></div>
          <p className="font-label-caps text-label-caps text-on-surface-variant/70 uppercase mb-2">Active Users</p>
          <div className="flex items-end gap-3">
            <h2 className="font-display-lg text-4xl text-on-surface font-bold">{metrics.activeUsers}</h2>
            <span className="text-tertiary font-bold flex items-center mb-1">
              <span className="material-symbols-outlined text-sm">group</span>
            </span>
          </div>
          <div className="flex -space-x-2 mt-4">
            <div className="w-8 h-8 rounded-full border border-surface bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary-container">U1</div>
            <div className="w-8 h-8 rounded-full border border-surface bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary-container">U2</div>
            <div className="w-8 h-8 rounded-full border border-surface bg-surface-container flex items-center justify-center text-[10px] font-bold text-primary-container">U3</div>
            <div className="w-8 h-8 rounded-full border border-surface bg-secondary-container flex items-center justify-center text-[10px] font-bold text-primary-container">+{metrics.activeUsers - 3}</div>
          </div>
        </div>

        <div className="glass-card rounded-xl p-card-padding relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-fixed-dim/10 blur-[50px] -mr-16 -mt-16"></div>
          <p className="font-label-caps text-label-caps text-on-surface-variant/70 uppercase mb-2">Global Accuracy</p>
          <div className="flex items-end gap-3">
            <h2 className="font-display-lg text-4xl text-secondary-fixed-dim font-bold">{metrics.averageAccuracy}%</h2>
            <span className="bg-tertiary-container text-tertiary px-2 py-0.5 rounded text-[10px] font-bold mb-2 uppercase tracking-tighter">ELITE</span>
          </div>
          <div className="flex items-center gap-2 mt-4 text-on-surface-variant/60 text-xs">
            <span className="material-symbols-outlined text-sm">info</span> Based on matches processed: {metrics.matchesProcessed}
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-tertiary/20 text-tertiary rounded-lg border border-tertiary/30 font-bold text-sm">
          {successMsg}
        </div>
      )}

      {/* Admin Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-gutter">
        
        {/* Left Side: Recent Predictions Table (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm">Recent Predictions History</h3>
                <p className="text-on-surface-variant/60 text-sm">Real-time performance metrics tracking</p>
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto">
                <button 
                  onClick={exportHistoryCsv}
                  className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg font-label-caps text-xs font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  EXPORT CSV
                </button>
                <select 
                  value={teamFilter}
                  onChange={(e) => setTeamFilter(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-on-surface focus:ring-secondary-container font-label-caps outline-none"
                >
                  <option value="All">Team: All</option>
                  <option value="IND">India</option>
                  <option value="AUS">Australia</option>
                  <option value="ENG">England</option>
                </select>
                
                <select 
                  value={venueFilter}
                  onChange={(e) => setVenueFilter(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-on-surface focus:ring-secondary-container font-label-caps outline-none"
                >
                  <option value="All">Venue: All</option>
                  <option value="Wankhede">Wankhede</option>
                  <option value="Lord's">Lord's</option>
                  <option value="MCG">MCG</option>
                </select>
              </div>
            </div>

            {/* Prediction Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5">
                  <tr className="text-xs">
                    <th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant/70 uppercase">Match Details</th>
                    <th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant/70 uppercase">Current Inning State</th>
                    <th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant/70 uppercase">Score Projection</th>
                    <th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant/70 uppercase">Model Confidence</th>
                    <th className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant/70 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {filteredHistory.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold">{item.matchName}</div>
                        <div className="text-xs text-on-surface-variant/60">{item.venueName}</div>
                      </td>
                      <td className="px-6 py-4 font-data-tabular">
                        {item.currentScore} ({item.currentOvers} Ovs)
                      </td>
                      <td className="px-6 py-4 font-data-tabular">
                        {item.predictedScoreMin} - {item.predictedScoreMax}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-tertiary-fixed-dim font-bold">{item.confidencePct}%</span>
                          <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-tertiary-fixed-dim" style={{ width: `${item.confidencePct}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                          item.status === 'LIVE' 
                            ? 'bg-secondary-container/10 text-secondary-container border-secondary-container/30'
                            : item.status === 'SETTLED'
                            ? 'bg-tertiary-container/30 text-tertiary border-tertiary/20'
                            : 'bg-warning-orange/10 text-warning-orange border-warning-orange/30'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredHistory.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-8 text-center text-on-surface-variant">
                        No prediction history found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Configuration Management Section (Forms to Add Data) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Add Team Card */}
            <div className="glass-card rounded-xl p-card-padding">
              <h3 className="font-headline-sm text-headline-sm mb-4">Add Team</h3>
              <form onSubmit={handleAddTeam} className="space-y-4 text-xs">
                <div>
                  <label className="text-on-surface-variant block mb-1 font-label-caps">TEAM NAME</label>
                  <input 
                    type="text" 
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    required
                    className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    placeholder="e.g. New Zealand" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">SHORT NAME</label>
                    <input 
                      type="text" 
                      value={teamShort}
                      onChange={(e) => setTeamShort(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                      placeholder="e.g. NZ" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">ICC RANK</label>
                    <input 
                      type="number" 
                      value={teamRank}
                      onChange={(e) => setTeamRank(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">WIN PCT</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={teamWinPct}
                      onChange={(e) => setTeamWinPct(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">BAT STR</label>
                    <input 
                      type="number" 
                      value={teamBatStr}
                      onChange={(e) => setTeamBatStr(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">BOWL STR</label>
                    <input 
                      type="number" 
                      value={teamBowlStr}
                      onChange={(e) => setTeamBowlStr(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-2 bg-secondary-container text-on-secondary-container font-bold rounded hover:brightness-110 active:scale-95 transition-all outline-none">
                  SAVE NEW TEAM
                </button>
              </form>
            </div>

            {/* Add Stadium Card */}
            <div className="glass-card rounded-xl p-card-padding">
              <h3 className="font-headline-sm text-headline-sm mb-4">Add Ground / Stadium</h3>
              <form onSubmit={handleAddStadium} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">STADIUM NAME</label>
                    <input 
                      type="text" 
                      value={stadiumName}
                      onChange={(e) => setStadiumName(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                      placeholder="e.g. Adelaide Oval" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">CITY</label>
                    <input 
                      type="text" 
                      value={stadiumCity}
                      onChange={(e) => setStadiumCity(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                      placeholder="e.g. Adelaide" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">AVG 1ST INNINGS</label>
                    <input 
                      type="number" 
                      value={stadiumAvg1st}
                      onChange={(e) => setStadiumAvg1st(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">AVG CHASE SCORE</label>
                    <input 
                      type="number" 
                      value={stadiumAvg2nd}
                      onChange={(e) => setStadiumAvg2nd(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">HIGHEST SCORE</label>
                    <input 
                      type="number" 
                      value={stadiumHighest}
                      onChange={(e) => setStadiumHighest(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                  <div>
                    <label className="text-on-surface-variant block mb-1 font-label-caps">LOWEST SCORE</label>
                    <input 
                      type="number" 
                      value={stadiumLowest}
                      onChange={(e) => setStadiumLowest(e.target.value)}
                      required
                      className="w-full bg-primary-container border border-white/10 rounded-lg p-2 focus:ring-1 focus:ring-secondary-container outline-none" 
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-2 bg-secondary-container text-on-secondary-container font-bold rounded hover:brightness-110 active:scale-95 transition-all outline-none">
                  SAVE NEW VENUE
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Side: Status Widgets (1 col) */}
        <div className="space-y-6">
          {/* Database Health Widget */}
          <div className="glass-card rounded-xl p-card-padding">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline-sm text-headline-sm">System Health</h3>
              <span className="material-symbols-outlined text-tertiary text-sm live-pulse">check_circle</span>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">database</span>
                  <span className="font-label-caps text-label-caps">H2 / MYSQL DATABASE</span>
                </div>
                <span className="text-tertiary font-bold uppercase">{health.database}</span>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">api</span>
                  <span className="font-label-caps text-label-caps">WEATHER API FEED</span>
                </div>
                <span className="text-tertiary font-bold uppercase">{health.externalApi}</span>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-fixed-dim">memory</span>
                  <span className="font-label-caps text-label-caps">COMPUTE SERVICES</span>
                </div>
                <span className="text-tertiary font-bold uppercase">{health.computeEngine}</span>
              </div>
            </div>
            
            <div className="mt-6 flex flex-col gap-2">
              <div className="flex justify-between text-xs text-on-surface-variant/60">
                <span>Calculated Response Latency</span>
                <span>{health.latency}</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-secondary-container w-[15%]"></div>
              </div>
            </div>
          </div>

          {/* Informational Widget */}
          <div className="glass-card rounded-xl p-card-padding text-xs text-on-surface-variant leading-relaxed">
            <span className="font-bold text-on-surface block mb-2 font-label-caps uppercase">Historical Data Logger</span>
            Every live prediction run is logged into the `predictions` database table. Accuracy percentages are computed automatically once actual match outcomes are uploaded by the admin or sports feeds.
          </div>
        </div>

      </div>
    </div>
  );
}
