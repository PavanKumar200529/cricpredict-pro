import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function DlsCalculator() {
  // Innings 1 state
  const [firstInningsScore, setFirstInningsScore] = useState(180);
  const [firstInningsWickets, setFirstInningsWickets] = useState(7);
  const [firstInningsOversPlayed, setFirstInningsOversPlayed] = useState(20.0);

  // Interruption state
  const [originalOvers, setOriginalOvers] = useState(20);
  const [reducedOvers, setReducedOvers] = useState(15);

  // Innings 2 state
  const [secondInningsScore, setSecondInningsScore] = useState(45);
  const [secondInningsWickets, setSecondInningsWickets] = useState(2);
  const [secondInningsOversPlayed, setSecondInningsOversPlayed] = useState(5.0);

  // DLS Output results
  const [dlsResponse, setDlsResponse] = useState({
    resourcePercentage1: 56.6,
    resourcePercentage2: 45.2,
    revisedTarget: 142,
    runsToWin: 97,
    ballsRemaining: 60,
    requiredRunRate: 9.70,
    powerplayOvers: 5,
    maxOversPerBowler: 3
  });

  const [loading, setLoading] = useState(false);

  // Calculate whenever inputs change
  useEffect(() => {
    const calculate = async () => {
      setLoading(true);
      try {
        const payload = {
          firstInningsScore: parseInt(firstInningsScore) || 0,
          firstInningsWickets: parseInt(firstInningsWickets) || 0,
          firstInningsOversPlayed: parseFloat(firstInningsOversPlayed) || 0.0,
          originalOvers: parseInt(originalOvers) || 20,
          reducedOvers: parseInt(reducedOvers) || 20,
          secondInningsScore: parseInt(secondInningsScore) || 0,
          secondInningsWickets: parseInt(secondInningsWickets) || 0,
          secondInningsOversPlayed: parseFloat(secondInningsOversPlayed) || 0.0
        };

        const res = await axios.post(`${API_BASE}/dls/calculate`, payload);
        setDlsResponse(res.data);
      } catch (err) {
        console.error("Error running DLS calculation", err);
      } finally {
        setLoading(false);
      }
    };
    
    // Set a debounce timer to avoid hammering the API
    const timer = setTimeout(() => {
      calculate();
    }, 300);

    return () => clearTimeout(timer);
  }, [
    firstInningsScore, firstInningsWickets, firstInningsOversPlayed,
    originalOvers, reducedOvers,
    secondInningsScore, secondInningsWickets, secondInningsOversPlayed
  ]);

  const handleReset = () => {
    setFirstInningsScore(180);
    setFirstInningsWickets(7);
    setFirstInningsOversPlayed(20.0);
    setOriginalOvers(20);
    setReducedOvers(20);
    setSecondInningsScore(0);
    setSecondInningsWickets(0);
    setSecondInningsOversPlayed(0.0);
  };

  const exportReport = () => {
    const csvRows = [
      ["Parameter", "Value"],
      ["Report Name", "CricPredict Pro - DLS Calculation Report"],
      ["Timestamp", new Date().toLocaleString()],
      ["DLS Method Version", "Duckworth-Lewis-Stern v4.0"],
      ["", ""],
      ["[First Innings Summary]", ""],
      ["Team 1 Score", firstInningsScore],
      ["Team 1 Wickets", firstInningsWickets],
      ["Team 1 Overs Played", firstInningsOversPlayed],
      ["", ""],
      ["[Match Interruption Details]", ""],
      ["Original Overs", originalOvers],
      ["Reduced Overs", reducedOvers],
      ["Resource % Team 1 Used", dlsResponse.resourcePercentage1.toFixed(1)],
      ["Resource % Team 2 Available", dlsResponse.resourcePercentage2.toFixed(1)],
      ["", ""],
      ["[Second Innings State]", ""],
      ["Team 2 Score", secondInningsScore],
      ["Team 2 Wickets", secondInningsWickets],
      ["Team 2 Overs Played", secondInningsOversPlayed],
      ["", ""],
      ["[DLS Engine Outputs & Projections]", ""],
      ["REVISED TARGET (RUNS)", dlsResponse.revisedTarget],
      ["RUNS TO WIN", dlsResponse.runsToWin],
      ["BALLS REMAINING", dlsResponse.ballsRemaining],
      ["REQUIRED RUN RATE", dlsResponse.requiredRunRate.toFixed(2)],
      ["POWERPLAY LENGTH (OVERS)", dlsResponse.powerplayOvers + ".0"],
      ["MAX OVERS PER BOWLER", dlsResponse.maxOversPerBowler]
    ];

    const csvContent = csvRows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "DLS_Calculation_Report_" + Date.now() + ".csv";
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <h1 className="font-headline-md text-headline-md text-on-surface mb-1">DLS Calculation Engine</h1>
          <p className="font-body-md text-on-surface-variant">Duckworth-Lewis-Stern v4.0 Precision Predictor</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-tertiary-container text-tertiary font-label-caps text-label-caps rounded-full flex items-center gap-2 animate-pulse">
            <span className="w-2 h-2 bg-tertiary rounded-full"></span> LIVE SYNC ACTIVE
          </span>
          <button 
            onClick={handleReset}
            className="bg-secondary-container text-on-secondary-container px-6 py-2 rounded font-label-caps text-label-caps hover:brightness-110 transition-all orange-glow"
          >
            RESET CALCULATOR
          </button>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        
        {/* Left Side: Inputs (8 cols) */}
        <div className="lg:col-span-8 space-y-gutter">
          
          {/* Section 1: First Innings */}
          <section className="glass-card p-card-padding rounded-xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-secondary-container"></div>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-secondary-container">sports_cricket</span>
              <h2 className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface">First Innings Summary</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Team 1 Score</label>
                <div className="relative">
                  <input 
                    value={firstInningsScore}
                    onChange={(e) => setFirstInningsScore(e.target.value)}
                    className="w-full bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm focus:ring-2 focus:ring-secondary-container focus:border-transparent outline-none" 
                    type="number" 
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 font-label-caps">RUNS</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Wickets Lost</label>
                <div className="relative">
                  <input 
                    value={firstInningsWickets}
                    onChange={(e) => setFirstInningsWickets(e.target.value)}
                    className="w-full bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm focus:ring-2 focus:ring-secondary-container focus:border-transparent outline-none" 
                    max="10" 
                    type="number" 
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 font-label-caps">WKT</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Overs Played</label>
                <div className="relative">
                  <input 
                    value={firstInningsOversPlayed}
                    onChange={(e) => setFirstInningsOversPlayed(e.target.value)}
                    className="w-full bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm focus:ring-2 focus:ring-secondary-container focus:border-transparent outline-none" 
                    step="0.1" 
                    type="number" 
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 font-label-caps">OVS</span>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Match Interruption */}
          <section className="glass-card p-card-padding rounded-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-warning-orange"></div>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-warning-orange">cloud_off</span>
              <h2 className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface">Match Interruption</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="font-label-caps text-label-caps text-on-surface-variant">Original Overs</label>
                  <span className="text-on-surface font-bold">{originalOvers}.0</span>
                </div>
                <input 
                  value={originalOvers}
                  onChange={(e) => {
                    setOriginalOvers(parseInt(e.target.value));
                    if (reducedOvers > parseInt(e.target.value)) {
                      setReducedOvers(parseInt(e.target.value));
                    }
                  }}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-warning-orange" 
                  max="50" 
                  min="5" 
                  type="range" 
                />
                <div className="flex justify-between text-[10px] text-on-surface-variant/50 font-bold">
                  <span>T20 (20 Ovs)</span>
                  <span>ODI (50 Ovs)</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="font-label-caps text-label-caps text-warning-orange">Reduced Overs</label>
                  <span className="text-warning-orange font-bold">{reducedOvers}.0</span>
                </div>
                <input 
                  value={reducedOvers}
                  onChange={(e) => setReducedOvers(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-warning-orange" 
                  max={originalOvers} 
                  min="5" 
                  type="range" 
                />
                <p className="text-[11px] italic text-on-surface-variant">
                  {originalOvers - reducedOvers > 0 
                    ? `Calculation reflects a ${Math.round((1 - reducedOvers/originalOvers)*100)}% reduction in available resources.`
                    : 'No overs lost in second innings.'}
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Second Innings State */}
          <section className="glass-card p-card-padding rounded-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-secondary-container"></div>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-secondary-container">timer</span>
              <h2 className="font-headline-sm text-headline-sm uppercase tracking-wider text-on-surface">Second Innings State</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Current Score (Runs / Wickets)</label>
                <div className="flex items-center gap-2">
                  <input 
                    value={secondInningsScore}
                    onChange={(e) => setSecondInningsScore(e.target.value)}
                    className="w-full bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm outline-none text-center" 
                    type="number" 
                  />
                  <span className="text-white/20 text-3xl">/</span>
                  <input 
                    value={secondInningsWickets}
                    onChange={(e) => setSecondInningsWickets(e.target.value)}
                    className="w-20 bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm outline-none text-center" 
                    max="10"
                    type="number" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-label-caps text-on-surface-variant block">Overs Bowled</label>
                <div className="relative">
                  <input 
                    value={secondInningsOversPlayed}
                    onChange={(e) => setSecondInningsOversPlayed(e.target.value)}
                    className="w-full bg-primary-container/50 border border-white/10 rounded-lg p-3 text-secondary-fixed-dim font-headline-sm outline-none" 
                    step="0.1" 
                    type="number" 
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 font-label-caps">OVS</span>
                </div>
              </div>
            </div>
          </section>

          {/* Restrictions info widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="glass-card p-card-padding rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary-container text-sm">shield</span>
                <h3 className="font-label-caps text-label-caps text-on-surface">Bowler Restrictions</h3>
              </div>
              <table className="w-full text-left">
                <thead className="border-b border-white/5">
                  <tr>
                    <th className="py-2 font-label-caps text-[10px] text-on-surface-variant">MAX OVERS PER BOWLER</th>
                    <th className="py-2 font-label-caps text-[10px] text-on-surface-variant">BOWLERS LIST ALLOTMENT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="py-3 font-data-tabular text-secondary-fixed-dim">
                      {dlsResponse.maxOversPerBowler} Overs
                    </td>
                    <td className="py-3 font-data-tabular text-on-surface">
                      Max {dlsResponse.maxOversPerBowler} overs for up to 5 bowlers.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="glass-card p-card-padding rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary-container text-sm">bolt</span>
                <h3 className="font-label-caps text-label-caps text-on-surface">Powerplay Recalculation</h3>
              </div>
              <div className="flex items-center justify-between bg-primary-container/30 p-4 rounded-lg">
                <div>
                  <p className="font-label-caps text-[10px] text-on-surface-variant">ACTIVE POWERPLAY LENGTH</p>
                  <p className="font-headline-sm text-secondary-fixed-dim">{dlsResponse.powerplayOvers}.0 Overs</p>
                </div>
                <span className="material-symbols-outlined text-4xl text-white/5">stadium</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Projections (4 cols) */}
        <div className="lg:col-span-4 space-y-gutter">
          
          {/* Main DLS Target projection panel */}
          <div className="bg-surface-container-high rounded-xl p-6 border border-warning-orange/30 orange-glow relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-warning-orange/10 rounded-full blur-3xl"></div>
            <h2 className="font-label-caps text-label-caps text-warning-orange mb-8 tracking-[0.2em]">DLS CALCULATOR PROJECTION</h2>
            
            <div className="space-y-8">
              <div className="flex justify-between items-end border-b border-white/5 pb-6">
                <div>
                  <p className="text-on-surface-variant text-[11px] font-bold">REVISED TARGET</p>
                  <p className="text-6xl font-display-lg text-on-surface tracking-tighter">
                    {loading ? '...' : dlsResponse.revisedTarget}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-on-surface-variant text-[11px] font-bold font-label-caps">TEAM 2 RESOURCES</p>
                  <p className="text-3xl font-headline-md text-secondary-fixed-dim">
                    {Math.round(dlsResponse.resourcePercentage2 * 10.0) / 10.0}%
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-container/40 p-4 rounded-lg">
                  <p className="font-label-caps text-[10px] text-on-surface-variant">RUNS TO WIN</p>
                  <p className="text-2xl font-headline-sm text-warning-orange">
                    {loading ? '...' : dlsResponse.runsToWin}
                  </p>
                </div>
                <div className="bg-primary-container/40 p-4 rounded-lg">
                  <p className="font-label-caps text-[10px] text-on-surface-variant">BALLS REMAINING</p>
                  <p className="text-2xl font-headline-sm text-on-surface">
                    {loading ? '...' : dlsResponse.ballsRemaining}
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-warning-orange/20 to-transparent p-6 rounded-xl border border-warning-orange/20">
                <p className="font-label-caps text-[10px] text-warning-orange mb-2">REQUIRED RUN RATE</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display-lg text-on-surface">
                    {loading ? '...' : dlsResponse.requiredRunRate.toFixed(2)}
                  </span>
                  <span className="text-on-surface-variant font-label-caps">RUNS / OVER</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button 
                onClick={exportReport}
                className="w-full bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-caps text-label-caps py-4 rounded-lg transition-all flex items-center justify-center gap-2 group outline-none"
              >
                EXPORT CALCULATIONS REPORT
                <span className="material-symbols-outlined text-sm group-hover:translate-y-1 transition-transform">download</span>
              </button>
            </div>
          </div>

          {/* Atmospheric stadium backdrop */}
          <div className="glass-card rounded-xl overflow-hidden aspect-square relative group">
            <div className="absolute inset-0 bg-primary-container opacity-40 z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent z-20"></div>
            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-on-surface-variant font-bold text-center text-xs p-6 relative">
              <span className="material-symbols-outlined text-6xl text-white/5 absolute">sports_cricket</span>
              <div className="z-30 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-secondary-container text-sm">location_on</span>
                  <span className="font-label-caps text-[10px] text-on-surface">WEATHER ADVISORY</span>
                </div>
                <h4 className="font-headline-sm text-lg font-bold text-on-surface mb-2">Active Interruption Analysis</h4>
                <p className="text-on-surface-variant text-xs leading-relaxed mb-4">
                  DLS resource reductions reflect active stadium weather sensors. Outfield dampness and rain probabilities are factored into score projections dynamically.
                </p>
                <div className="inline-block px-3 py-1 bg-warning-orange/20 text-warning-orange text-[10px] font-bold rounded border border-warning-orange/30">
                  DAMP OUTFIELD - SLOW OUTFIELD SPEED MODIFIER ACTIVE
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
