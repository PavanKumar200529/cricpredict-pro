import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, RadialBarChart, RadialBar, Legend
} from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function Dashboard() {
  // Config state
  const [teams, setTeams] = useState([]);
  const [stadiums, setStadiums] = useState([]);
  const [pitchTypes, setPitchTypes] = useState([]);
  
  const [team1Id, setTeam1Id] = useState('');
  const [team2Id, setTeam2Id] = useState('');
  const [stadiumId, setStadiumId] = useState('');
  const [pitchTypeId, setPitchTypeId] = useState('');
  
  // Weather state
  const [citySearch, setCitySearch] = useState('Mumbai');
  const [weather, setWeather] = useState({
    temp: 29.0,
    humidity: 70.0,
    windSpeed: 12.0,
    rainProb: 15.0,
    cloudCover: 30.0,
    conditionText: 'Humid',
    impactScore: 8.5,
    details: 'High humidity expected to reduce swing later. Heavy dew factor predicted after 8:00 PM IST.'
  });

  // Prediction Form State
  const [currentRuns, setCurrentRuns] = useState(125);
  const [currentWickets, setCurrentWickets] = useState(3);
  const [currentOvers, setCurrentOvers] = useState(15.2);
  const [totalOvers, setTotalOvers] = useState(20);

  // Prediction Response State
  const [prediction, setPrediction] = useState({
    predictedScoreMin: 185,
    predictedScoreMax: 195,
    confidencePct: 88.0,
    expectedRunRate: 8.15,
    wicketProjection: 6,
    winProbabilityTeam1: 62.0,
    winProbabilityTeam2: 38.0,
    currentRunRate: 8.15,
    momentumScore: 78.0,
    pressureIndex: 45.0,
    winningOddsTeam1: 1.61,
    winningOddsTeam2: 2.63
  });

  const [loading, setLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Fetch setup metadata on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamsRes, stadiumsRes, pitchesRes] = await Promise.all([
          axios.get(`${API_BASE}/teams`),
          axios.get(`${API_BASE}/stadiums`),
          axios.get(`${API_BASE}/admin/pitch-types`)
        ]);
        
        setTeams(teamsRes.data);
        setStadiums(stadiumsRes.data);
        setPitchTypes(pitchesRes.data);

        // Pre-select defaults
        if (teamsRes.data.length >= 2) {
          const t1 = teamsRes.data.find(t => t.shortName === 'IND');
          const t2 = teamsRes.data.find(t => t.shortName === 'AUS');
          setTeam1Id(t1 ? t1.id : teamsRes.data[0].id);
          setTeam2Id(t2 ? t2.id : teamsRes.data[1].id);
        }
        if (stadiumsRes.data.length > 0) {
          setStadiumId(stadiumsRes.data[0].id);
          // Set initial search to the stadium's city
          setCitySearch(stadiumsRes.data[0].city);
          fetchWeather(stadiumsRes.data[0].city);
        }
        if (pitchesRes.data.length > 0) {
          setPitchTypeId(pitchesRes.data[0].id);
        }
      } catch (err) {
        console.error("Error fetching setup metadata", err);
      }
    };
    fetchData();
  }, []);

  // Fetch weather
  const fetchWeather = async (city) => {
    setWeatherLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/weather?city=${city}`);
      setWeather(res.data);
    } catch (err) {
      console.error("Error fetching weather", err);
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleWeatherSearch = (e) => {
    e.preventDefault();
    fetchWeather(citySearch);
  };

  // Run Score Prediction
  const handlePredict = async () => {
    setLoading(true);
    try {
      const payload = {
        team1Id: team1Id ? parseInt(team1Id) : null,
        team2Id: team2Id ? parseInt(team2Id) : null,
        stadiumId: stadiumId ? parseInt(stadiumId) : null,
        pitchTypeId: pitchTypeId ? parseInt(pitchTypeId) : null,
        currentRuns: parseInt(currentRuns),
        currentWickets: parseInt(currentWickets),
        currentOvers: parseFloat(currentOvers),
        totalOvers: parseInt(totalOvers),
        weatherCondition: weather.conditionText,
        weatherImpactScore: weather.impactScore
      };
      
      const res = await axios.post(`${API_BASE}/predictions/predict`, payload);
      setPrediction(res.data);
    } catch (err) {
      console.error("Error generating prediction", err);
    } finally {
      setLoading(false);
    }
  };

  // Active stadium / team objects
  const activeStadium = stadiums.find(s => s.id === parseInt(stadiumId));
  const activeTeam1 = teams.find(t => t.id === parseInt(team1Id));
  const activeTeam2 = teams.find(t => t.id === parseInt(team2Id));

  // Generate run rate chart data
  const generateChartData = () => {
    const data = [];
    const crr = prediction.currentRunRate;
    const err = prediction.expectedRunRate;
    
    // Convert current overs to whole number
    const currentOversFloat = Math.floor(currentOvers) + (Math.round((currentOvers - Math.floor(currentOvers)) * 10) / 6.0);
    const completedOvers = Math.min(totalOvers, Math.floor(currentOversFloat));

    // Historical progression (0 to completedOvers)
    for (let over = 1; over <= totalOvers; over++) {
      let rate;
      if (over <= completedOvers) {
        // Mock slight variations around current run rate for history
        const variation = Math.sin(over) * 0.5;
        rate = Math.max(3.0, crr + variation);
      } else {
        // Progression matching predicted run rate for remaining overs
        rate = err;
      }
      data.push({
        over: `Over ${over}`,
        'Run Rate': parseFloat(rate.toFixed(2)),
        isProjected: over > completedOvers
      });
    }
    return data;
  };

  const exportPredictionCsv = () => {
    if (!prediction) return;
    
    const csvRows = [
      ["Parameter", "Value"],
      ["Report Name", "CricPredict Pro - Live Prediction Engine Report"],
      ["Timestamp", new Date().toLocaleString()],
      ["Match Setup", `${activeTeam1 ? activeTeam1.name : 'N/A'} vs ${activeTeam2 ? activeTeam2.name : 'N/A'}`],
      ["Venue / Stadium", activeStadium ? activeStadium.name : 'N/A'],
      ["City", activeStadium ? activeStadium.city : 'N/A'],
      ["Pitch Condition", pitchTypes.find(p => p.id === parseInt(pitchTypeId))?.name || 'N/A'],
      ["", ""],
      ["[Innings Current State]", ""],
      ["Current Runs", currentRuns],
      ["Wickets Lost", currentWickets],
      ["Overs Completed", currentOvers],
      ["Total Overs", totalOvers],
      ["Current Run Rate", prediction.currentRunRate],
      ["", ""],
      ["[Atmospheric Data]", ""],
      ["City Weather", citySearch],
      ["Temperature", weather.temp + " °C"],
      ["Humidity", weather.humidity + "%"],
      ["Rain Probability", weather.rainProb + "%"],
      ["Wind Speed", weather.windSpeed + " km/h"],
      ["Weather Impact Score", weather.impactScore + "/10"],
      ["Details", weather.details],
      ["", ""],
      ["[Prediction Projections]", ""],
      ["Projected Score Min", prediction.predictedScoreMin],
      ["Projected Score Max", prediction.predictedScoreMax],
      ["Confidence Pct", prediction.confidencePct + "%"],
      ["Expected Run Rate", prediction.expectedRunRate],
      ["Wicket Projection", prediction.wicketProjection],
      ["Win Probability Team A (Batting)", prediction.winProbabilityTeam1 + "%"],
      ["Win Probability Team B (Bowling)", prediction.winProbabilityTeam2 + "%"],
      ["Momentum Score", prediction.momentumScore],
      ["Pressure Index", prediction.pressureIndex],
      ["Odds Team A (Batting)", "x" + prediction.winningOddsTeam1],
      ["Odds Team B (Bowling)", "x" + prediction.winningOddsTeam2]
    ];

    const csvContent = csvRows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "Score_Prediction_Report_" + Date.now() + ".csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 500);
  };

  const chartData = generateChartData();

  return (
    <div>
      {/* Header Section */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2 py-0.5 bg-tertiary/20 text-tertiary-fixed-dim border border-tertiary/30 rounded text-[10px] font-bold pulse-live">LIVE NOW</span>
            <span className="text-on-surface-variant/60 font-label-caps text-label-caps">ANALYTICS ENGINE v4.0</span>
          </div>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Match Analysis <span className="text-secondary-fixed-dim">Engine</span>
          </h1>
        </div>
        <button 
          onClick={handlePredict}
          className="flex items-center gap-4 glass-card px-6 py-4 rounded-xl text-left hover:text-secondary-fixed-dim"
        >
          <div>
            <p className="font-label-caps text-[10px] text-on-surface-variant">TRIGGER CALCULATION</p>
            <p className="font-data-tabular text-data-tabular text-secondary-fixed-dim">RUN SCORE PROJECTION</p>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <span className={`material-symbols-outlined text-secondary-fixed-dim text-2xl ${loading ? 'animate-spin' : ''}`}>
            sync
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Left Bento: Setup & Predictions (8 cols) */}
        <div className="lg:col-span-8 space-y-gutter">
          
          {/* Match Setup Section */}
          <div className="glass-card rounded-2xl p-card-padding overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-fixed-dim/5 blur-3xl -mr-16 -mt-16"></div>
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary-fixed-dim">stadium</span>
                <h3 className="font-headline-sm text-headline-sm">Match Setup Configuration</h3>
              </div>
              <span className="bg-white/5 text-on-surface-variant/80 px-3 py-1 rounded-full text-[10px] font-bold border border-white/5 uppercase">
                Match Setup
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative mb-6">
              {/* Divider Line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent transform -translate-x-1/2"></div>
              
              {/* Team 1 Selector */}
              <div className="space-y-6">
                <div>
                  <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">SELECT TEAM A (BATTING)</label>
                  <select 
                    value={team1Id} 
                    onChange={(e) => setTeam1Id(e.target.value)}
                    className="w-full bg-primary-container border border-white/10 rounded-lg p-3 text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                  >
                    {teams.map(t => (
                      <option key={t.id} value={t.id}>{t.name} ({t.shortName})</option>
                    ))}
                  </select>
                </div>

                {activeTeam1 && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-10 rounded bg-blue-900/30 border border-white/10 flex items-center justify-center font-bold text-xs">
                        {activeTeam1.shortName}
                      </div>
                      <div>
                        <p className="font-label-caps text-[10px] text-on-surface-variant">TEAM A RANK</p>
                        <h4 className="font-headline-sm text-lg font-bold">#{activeTeam1.iccRank} in ICC</h4>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-label-caps text-[10px] text-on-surface-variant">WIN PROBABILITY</p>
                      <p className="font-display-lg text-2xl text-secondary-fixed-dim">{prediction.winProbabilityTeam1}%</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Team 2 Selector */}
              <div className="space-y-6">
                <div>
                  <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">SELECT TEAM B (BOWLING)</label>
                  <select 
                    value={team2Id} 
                    onChange={(e) => setTeam2Id(e.target.value)}
                    className="w-full bg-primary-container border border-white/10 rounded-lg p-3 text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                  >
                    {teams.map(t => (
                      <option key={t.id} value={t.id}>{t.name} ({t.shortName})</option>
                    ))}
                  </select>
                </div>

                {activeTeam2 && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-10 rounded bg-blue-900/30 border border-white/10 flex items-center justify-center font-bold text-xs">
                        {activeTeam2.shortName}
                      </div>
                      <div>
                        <p className="font-label-caps text-[10px] text-on-surface-variant">TEAM B RANK</p>
                        <h4 className="font-headline-sm text-lg font-bold">#{activeTeam2.iccRank} in ICC</h4>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-label-caps text-[10px] text-on-surface-variant">WIN PROBABILITY</p>
                      <p className="font-display-lg text-2xl text-on-surface-variant">{prediction.winProbabilityTeam2}%</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stadium & Pitch selectors */}
            <div className="border-t border-white/10 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">VENUE / STADIUM</label>
                <select 
                  value={stadiumId}
                  onChange={(e) => {
                    setStadiumId(e.target.value);
                    const selected = stadiums.find(s => s.id === parseInt(e.target.value));
                    if (selected) {
                      setCitySearch(selected.city);
                      fetchWeather(selected.city);
                    }
                  }}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                >
                  {stadiums.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.city})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">PITCH CONDITION</label>
                <select 
                  value={pitchTypeId}
                  onChange={(e) => setPitchTypeId(e.target.value)}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                >
                  {pitchTypes.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {activeStadium && (
              <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/5 flex flex-wrap justify-between gap-4 text-sm text-on-surface-variant">
                <div>AVG 1ST INNINGS: <span className="text-on-surface font-bold">{activeStadium.avgFirstInningsScore} runs</span></div>
                <div>AVG CHASE SCORE: <span className="text-on-surface font-bold">{activeStadium.avgSecondInningsScore} runs</span></div>
                <div>WIN BATTING FIRST: <span className="text-on-surface font-bold">{activeStadium.winPctBatFirst}%</span></div>
                <div>WIN CHASING: <span className="text-on-surface font-bold">{activeStadium.winPctChasing}%</span></div>
              </div>
            )}
          </div>

          {/* Score Input Form */}
          <div className="glass-card rounded-2xl p-card-padding">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-secondary-fixed-dim">edit_document</span>
              <h3 className="font-headline-sm text-headline-sm">Match Innings State</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">CURRENT RUNS</label>
                <input 
                  type="number" 
                  value={currentRuns}
                  onChange={(e) => setCurrentRuns(e.target.value)}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 font-bold text-center text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                />
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">WICKETS LOST</label>
                <input 
                  type="number" 
                  max="10"
                  value={currentWickets}
                  onChange={(e) => setCurrentWickets(e.target.value)}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 font-bold text-center text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                />
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">OVERS COMPLETED</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={currentOvers}
                  onChange={(e) => setCurrentOvers(e.target.value)}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 font-bold text-center text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                />
              </div>

              <div>
                <label className="font-label-caps text-[10px] text-on-surface-variant block mb-2">TOTAL OVERS</label>
                <select 
                  value={totalOvers}
                  onChange={(e) => setTotalOvers(e.target.value)}
                  className="w-full bg-primary-container border border-white/10 rounded-lg p-3 font-bold text-center text-on-surface focus:ring-2 focus:ring-secondary-container outline-none"
                >
                  <option value={20}>20 (T20)</option>
                  <option value={50}>50 (ODI)</option>
                </select>
              </div>
            </div>
            
            <button 
              onClick={handlePredict}
              className="w-full mt-6 py-4 bg-secondary-container text-on-secondary-container font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-95 transition-all outline-none"
            >
              <span>GENERATE SCORE PREDICTION</span>
            </button>
          </div>

          {/* Live Prediction Output Panel */}
          <div className="glass-card rounded-2xl p-card-padding">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary-fixed-dim">monitoring</span>
                <h3 className="font-headline-sm text-headline-sm">Live Prediction Engine Projections</h3>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={exportPredictionCsv}
                  className="bg-surface-container-high border border-white/10 px-4 py-2 rounded-lg font-label-caps text-xs text-on-surface hover:border-secondary-container transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  EXPORT CSV
                </button>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-label-caps text-[10px] text-on-surface-variant">CONFIDENCE</p>
                    <p className="font-data-tabular text-tertiary-fixed-dim">{prediction.confidencePct}%</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-tertiary-fixed-dim flex items-center justify-center font-bold text-xs text-tertiary-fixed-dim">
                    {prediction.confidencePct}%
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
              <div className="bg-secondary-container/10 border border-secondary-container/20 rounded-2xl p-6">
                <p className="font-label-caps text-label-caps text-secondary-fixed-dim mb-1">CURRENT RUN RATE</p>
                <h2 className="font-display-lg text-4xl text-on-surface">{prediction.currentRunRate}</h2>
                <p className="font-body-md text-on-surface-variant">({currentRuns} runs in {currentOvers} overs)</p>
                <div className="mt-4 flex items-center gap-2 text-tertiary-fixed-dim text-sm">
                  <span className="material-symbols-outlined text-sm">arrow_upward</span>
                  <span>Expected: {prediction.expectedRunRate} RPO</span>
                </div>
              </div>

              <div className="md:col-span-2 bg-white/5 rounded-2xl p-6 flex flex-col justify-center">
                <p className="font-label-caps text-label-caps text-on-surface-variant mb-4">PROJECTED SCORE RANGE</p>
                <div className="flex items-end gap-2">
                  <span className="font-display-lg text-5xl text-on-surface">{prediction.predictedScoreMin}</span>
                  <span className="text-on-surface-variant text-2xl mb-2">—</span>
                  <span className="font-display-lg text-5xl text-on-surface">{prediction.predictedScoreMax}</span>
                </div>
                <div className="w-full h-4 bg-white/5 rounded-full mt-6 relative overflow-hidden">
                  <div className="absolute h-full bg-gradient-to-r from-secondary-fixed-dim/20 via-secondary-fixed-dim to-secondary-fixed-dim/20 w-1/3 left-1/3 blur-[2px]"></div>
                  {/* Glowing Range Indicator */}
                  <div className="absolute w-4 h-4 bg-white rounded-full border-2 border-secondary-fixed-dim shadow-[0_0_10px_#00d2ff] left-[55%] -ml-2"></div>
                </div>
              </div>
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="h-56 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
                <p className="font-label-caps text-[10px] text-on-surface-variant mb-4 uppercase">Run Rate Progression (Worm)</p>
                <div className="flex-grow">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="wormGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="over" stroke="#909096" fontSize={10} tickLine={false} />
                      <YAxis stroke="#909096" fontSize={10} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#161B2D', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                        labelStyle={{ color: '#c7c6cc' }}
                      />
                      <Area type="monotone" dataKey="Run Rate" stroke="#00d2ff" strokeWidth={2} fillOpacity={1} fill="url(#wormGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="h-56 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <p className="font-label-caps text-[10px] text-on-surface-variant mb-2 uppercase">Wicket Impact Analysis</p>
                  <p className="text-xs text-on-surface-variant">Impact of wicket loss on remaining scoring potential.</p>
                </div>
                
                <div className="flex items-center justify-around gap-2 my-2">
                  <div className="text-center">
                    <p className="text-3xl font-bold font-display-lg text-error">{currentWickets}</p>
                    <p className="text-[10px] text-on-surface-variant">LOST</p>
                  </div>
                  <div className="w-px h-12 bg-white/10"></div>
                  <div className="text-center">
                    <p className="text-3xl font-bold font-display-lg text-secondary-fixed-dim">{prediction.wicketProjection}</p>
                    <p className="text-[10px] text-on-surface-variant">PROJECTED</p>
                  </div>
                </div>

                {currentWickets >= 5 ? (
                  <div className="bg-error/10 text-error p-3 rounded-lg border border-error/20 font-bold text-xs flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-error">warning</span>
                    HIGH RISK ZONE - BATTING DEPTH COLLAPSE RISK
                  </div>
                ) : (
                  <div className="bg-tertiary-container/30 text-tertiary p-3 rounded-lg border border-tertiary/20 font-bold text-xs flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-tertiary">check_circle</span>
                    STABLE INNINGS PATTERN - BATTING STRENGTH PRESERVED
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento: Weather & Insights (4 cols) */}
        <div className="lg:col-span-4 space-y-gutter">
          
          {/* Atmospheric Data section */}
          <div className="glass-card rounded-2xl p-card-padding flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-secondary-fixed-dim">cloudy_snowing</span>
              <h3 className="font-headline-sm text-headline-sm">Atmospheric Data</h3>
            </div>
            
            <form onSubmit={handleWeatherSearch} className="relative mb-8">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50">search</span>
              <input 
                value={citySearch}
                onChange={(e) => setCitySearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-secondary-fixed-dim text-on-surface transition-all outline-none" 
                placeholder="Search City..."
                type="text"
              />
              <button type="submit" className="hidden">Search</button>
            </form>

            {weatherLoading ? (
              <div className="flex justify-center items-center py-12">
                <span className="material-symbols-outlined animate-spin text-secondary-fixed-dim text-4xl">sync</span>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="font-label-caps text-[10px] text-on-surface-variant">TEMP</p>
                    <p className="font-headline-md text-xl">{weather.temp}°C</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="font-label-caps text-[10px] text-on-surface-variant">HUMIDITY</p>
                    <p className="font-headline-md text-xl">{weather.humidity}%</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="font-label-caps text-[10px] text-on-surface-variant">RAIN PROB.</p>
                    <p className="font-headline-md text-xl text-secondary-fixed-dim">{weather.rainProb}%</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <p className="font-label-caps text-[10px] text-on-surface-variant">WIND SPEED</p>
                    <p className="font-headline-md text-xl">{weather.windSpeed}km/h</p>
                  </div>
                </div>

                <div className="bg-secondary-container/5 rounded-2xl p-6 border border-secondary-container/10 text-center relative overflow-hidden">
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-tertiary-fixed-dim/10 blur-2xl rounded-full"></div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant mb-4">WEATHER IMPACT SCORE</p>
                  <div className="text-6xl font-display-lg text-tertiary-fixed-dim mb-2">
                    {weather.impactScore}<span className="text-2xl text-on-surface-variant/40">/10</span>
                  </div>
                  <p className="text-sm text-tertiary-fixed-dim font-bold mb-4 uppercase">
                    {weather.impactScore >= 7.5 ? 'Favorable for Batting' : weather.impactScore >= 5.0 ? 'Balanced Conditions' : 'Difficult for Batting'}
                  </p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {weather.details}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Advanced Analytics Indicators (Odds, Momentum, Pressure) */}
          <div className="glass-card rounded-2xl p-card-padding space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary-fixed-dim">query_stats</span>
              <h3 className="font-headline-sm text-headline-sm">Match Insights Engine</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                <p className="font-label-caps text-[10px] text-on-surface-variant mb-1">MOMENTUM SCORE</p>
                <div className="text-2xl font-bold font-display-lg text-tertiary-fixed-dim">{prediction.momentumScore}</div>
                <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-tertiary-fixed-dim" style={{ width: `${prediction.momentumScore}%` }}></div>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                <p className="font-label-caps text-[10px] text-on-surface-variant mb-1">PRESSURE INDEX</p>
                <div className="text-2xl font-bold font-display-lg text-warning-orange">{prediction.pressureIndex}</div>
                <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-warning-orange" style={{ width: `${prediction.pressureIndex}%` }}></div>
                </div>
              </div>
            </div>

            {/* Odds Table */}
            <div className="border-t border-white/10 pt-4">
              <p className="font-label-caps text-[10px] text-on-surface-variant mb-4 uppercase">Live Betting Odds Projections</p>
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                <div>
                  <p className="text-xs font-bold text-on-surface">Team A (Batting)</p>
                  <p className="text-[10px] text-on-surface-variant">Payout multiplier</p>
                </div>
                <span className="font-display-lg text-lg text-secondary-fixed-dim font-bold">x {prediction.winningOddsTeam1}</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5 mt-2">
                <div>
                  <p className="text-xs font-bold text-on-surface">Team B (Bowling)</p>
                  <p className="text-[10px] text-on-surface-variant">Payout multiplier</p>
                </div>
                <span className="font-display-lg text-lg text-on-surface-variant font-bold">x {prediction.winningOddsTeam2}</span>
              </div>
            </div>

            {/* Analyst Insight Card */}
            <div className="glass-card rounded-2xl p-6 bg-gradient-to-br from-[#161B2D] to-[#0A0E1A]">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-on-tertiary-fixed-variant/20 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim">tips_and_updates</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface mb-1">Analyst Insight</h4>
                  <p className="text-xs text-on-surface-variant leading-tight">
                    {activeStadium ? `Historical records at ${activeStadium.name} indicate a ${activeStadium.winPctBatFirst}% advantage for teams batting first. Pitch conditions (${pitchTypes.find(p => p.id === parseInt(pitchTypeId))?.name || 'Balanced'}) support run acceleration in later overs.` : 'Historical conditions show a dynamic pitch behavior. Spinnners likely to find purchase in middle overs.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
      
      {/* Global Status Footer */}
      <footer className="mt-12 py-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-label-caps tracking-widest text-on-surface-variant/40">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-tertiary pulse-live"></div>
          <p className="text-on-surface-variant">CONNECTED TO GLOBAL SPORTS FEED v4.2.1</p>
        </div>
        <div className="flex gap-8">
          <a className="hover:text-on-surface transition-colors" href="#">PRIVACY POLICY</a>
          <a className="hover:text-on-surface transition-colors" href="#">API DOCUMENTATION</a>
          <a className="hover:text-on-surface transition-colors" href="#">SYSTEM STATUS</a>
        </div>
        <div>
          © 2026 CRICPREDICT PRO. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}
