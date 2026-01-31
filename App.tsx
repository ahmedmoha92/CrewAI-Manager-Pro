import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { CrewBuilder } from './pages/CrewBuilder';
import { CrewRunner } from './pages/CrewRunner';
import { AppView, Crew, RunLog } from './types';
import { Settings, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

// --- Default Crew 1: Tech Innovation ---
const TECH_CREW: Crew = {
  id: uuidv4(),
  name: 'Tech Innovation Researchers',
  description: 'A dedicated team for finding and conceptualizing new tech products.',
  createdAt: new Date().toISOString(),
  agents: [
    { id: uuidv4(), name: 'Alex', role: 'Trend Analyst', goal: 'Identify emerging market trends', backstory: 'Ex-VC analyst obsessed with data.', color: 'bg-blue-500', tools: ['googleSearch'] },
    { id: uuidv4(), name: 'Sam', role: 'Product Visionary', goal: 'Propose a product based on trends', backstory: 'Serial entrepreneur.', color: 'bg-purple-500' }
  ],
  tasks: [
    { id: uuidv4(), agentId: '', description: 'Find 3 top trends in {topic}', expectedOutput: 'List of trends' },
    { id: uuidv4(), agentId: '', description: 'Create a product concept for the top trend', expectedOutput: 'Concept doc' }
  ],
  isDeployed: false,
  apiToken: ''
};
// Link agents for Tech Crew
TECH_CREW.tasks[0].agentId = TECH_CREW.agents[0].id;
TECH_CREW.tasks[1].agentId = TECH_CREW.agents[1].id;

// --- Default Crew 2: Content Marketing ---
const MARKETING_CREW: Crew = {
  id: uuidv4(),
  name: 'Content Marketing Engine',
  description: 'A creative team that turns topics into SEO-optimized blog posts.',
  createdAt: new Date(Date.now() - 86400000).toISOString(), // Created yesterday
  agents: [
    { id: uuidv4(), name: 'Sarah', role: 'Content Strategist', goal: 'Identify high-impact keywords and content angles', backstory: 'SEO specialist with a background in digital marketing.', color: 'bg-pink-500', tools: ['googleSearch'] },
    { id: uuidv4(), name: 'Mike', role: 'Creative Writer', goal: 'Write engaging, human-like narratives', backstory: 'Published author turned copywriter.', color: 'bg-orange-500' },
    { id: uuidv4(), name: 'Elena', role: 'Chief Editor', goal: 'Ensure grammatical perfection and brand voice consistency', backstory: 'Former managing editor at a major tech publication.', color: 'bg-emerald-500' }
  ],
  tasks: [
    { id: uuidv4(), agentId: '', description: 'Conduct keyword research and create a content outline for {topic}', expectedOutput: 'SEO keyword list and H1-H3 outline' },
    { id: uuidv4(), agentId: '', description: 'Draft a comprehensive blog post based on the outline about {topic}', expectedOutput: 'Full blog post in markdown' },
    { id: uuidv4(), agentId: '', description: 'Review the draft for tone, clarity, and SEO optimization', expectedOutput: 'Final polished article' }
  ],
  isDeployed: false,
  apiToken: ''
};
// Link agents for Marketing Crew
MARKETING_CREW.tasks[0].agentId = MARKETING_CREW.agents[0].id;
MARKETING_CREW.tasks[1].agentId = MARKETING_CREW.agents[1].id;
MARKETING_CREW.tasks[2].agentId = MARKETING_CREW.agents[2].id;

// --- Default Crew 3: Financial Analysis ---
const FINANCE_CREW: Crew = {
  id: uuidv4(),
  name: 'Market Analysis Unit',
  description: 'Financial experts providing deep-dive investment memos.',
  createdAt: new Date(Date.now() - 172800000).toISOString(), // Created 2 days ago
  agents: [
    { id: uuidv4(), name: 'Marcus', role: 'Senior Data Analyst', goal: 'Gather accurate financial data and news', backstory: 'Quantitative analyst with 15 years on Wall Street.', color: 'bg-cyan-500', tools: ['googleSearch'] },
    { id: uuidv4(), name: 'Diana', role: 'Investment Strategist', goal: 'Synthesize data into actionable investment advice', backstory: 'Hedge fund manager focused on macro-economics.', color: 'bg-violet-500' }
  ],
  tasks: [
    { id: uuidv4(), agentId: '', description: 'Search for recent financial news, stock performance, and analyst ratings for {topic}', expectedOutput: 'Data summary report' },
    { id: uuidv4(), agentId: '', description: 'Analyze the data and write an investment memo regarding {topic}', expectedOutput: 'Investment Recommendation (Buy/Sell/Hold) with rationale' }
  ],
  isDeployed: false,
  apiToken: ''
};
// Link agents for Finance Crew
FINANCE_CREW.tasks[0].agentId = FINANCE_CREW.agents[0].id;
FINANCE_CREW.tasks[1].agentId = FINANCE_CREW.agents[1].id;

const DEFAULT_CREWS = [TECH_CREW, MARKETING_CREW, FINANCE_CREW];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [crews, setCrews] = useState<Crew[]>([]);
  const [logs, setLogs] = useState<RunLog[]>([]);
  const [selectedCrewId, setSelectedCrewId] = useState<string | undefined>(undefined);
  const [apiKey, setApiKey] = useState('');

  // Load data on mount
  useEffect(() => {
    const savedCrews = localStorage.getItem('crews');
    const savedLogs = localStorage.getItem('logs');
    const savedKey = localStorage.getItem('gemini_api_key');

    if (savedCrews) {
        setCrews(JSON.parse(savedCrews));
    } else {
      setCrews(DEFAULT_CREWS);
      localStorage.setItem('crews', JSON.stringify(DEFAULT_CREWS));
    }

    if (savedLogs) setLogs(JSON.parse(savedLogs));
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleSaveCrew = (newCrew: Crew) => {
    const updatedCrews = [newCrew, ...crews];
    setCrews(updatedCrews);
    localStorage.setItem('crews', JSON.stringify(updatedCrews));
    setCurrentView(AppView.DASHBOARD);
  };

  const handleUpdateCrew = (updatedCrew: Crew) => {
    const updatedCrews = crews.map(c => c.id === updatedCrew.id ? updatedCrew : c);
    setCrews(updatedCrews);
    localStorage.setItem('crews', JSON.stringify(updatedCrews));
  };

  const handleRunComplete = (log: RunLog) => {
    const updatedLogs = [log, ...logs];
    setLogs(updatedLogs);
    localStorage.setItem('logs', JSON.stringify(updatedLogs));
  };

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
  };
  
  const deleteLog = (id: string) => {
    const updated = logs.filter(l => l.id !== id);
    setLogs(updated);
    localStorage.setItem('logs', JSON.stringify(updated));
  }

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <Dashboard 
            crews={crews} 
            logs={logs} 
            onChangeView={setCurrentView}
            onSelectCrewForRun={(id) => {
              setSelectedCrewId(id);
              setCurrentView(AppView.RUNNER);
            }}
            onUpdateCrew={handleUpdateCrew}
          />
        );
      case AppView.BUILDER:
        return (
          <CrewBuilder 
            onSave={handleSaveCrew} 
            onCancel={() => setCurrentView(AppView.DASHBOARD)} 
          />
        );
      case AppView.RUNNER:
        return (
          <CrewRunner 
            crews={crews} 
            selectedCrewId={selectedCrewId}
            onRunComplete={handleRunComplete}
          />
        );
      case AppView.HISTORY:
        return (
          <div className="space-y-6 animate-in fade-in">
             <h2 className="text-2xl font-bold text-white mb-6">Mission History</h2>
             {logs.length === 0 ? (
               <div className="text-gray-500 text-center py-12">No logs recorded yet.</div>
             ) : (
               <div className="space-y-4">
                 {logs.map(log => (
                   <div key={log.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                     <div className="flex justify-between items-start mb-4">
                       <div>
                         <h3 className="font-bold text-lg text-white">{log.crewName}</h3>
                         <div className="flex items-center gap-3 text-sm mt-1">
                           <span className="text-gray-400">Input: <span className="text-indigo-300">{log.input}</span></span>
                           <span className="text-gray-600">•</span>
                           <span className="text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
                         </div>
                       </div>
                       <div className="flex items-center gap-2">
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                log.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                                {log.status}
                            </span>
                            <button onClick={() => deleteLog(log.id)} className="p-2 text-gray-600 hover:text-red-400 hover:bg-gray-800 rounded">
                                <Trash2 className="w-4 h-4" />
                            </button>
                       </div>
                     </div>
                     
                     {/* Simplified result view for history */}
                     {log.finalOutput && (
                        <div className="bg-gray-950 p-4 rounded-lg text-sm text-gray-300 font-mono overflow-auto max-h-40 whitespace-pre-wrap border border-gray-800">
                          {log.finalOutput.substring(0, 300)}...
                          <div className="mt-2 text-xs text-indigo-400 italic">Open runner to view full step details</div>
                        </div>
                     )}
                   </div>
                 ))}
               </div>
             )}
          </div>
        );
      case AppView.SETTINGS:
        return (
          <div className="max-w-2xl mx-auto mt-10 animate-in fade-in">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-indigo-600/20 p-3 rounded-full">
                  <Settings className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Application Settings</h2>
                  <p className="text-gray-400">Configure your Gemini API connection.</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">Google Gemini API Key</label>
                  <input 
                    type="password"
                    value={apiKey}
                    onChange={(e) => saveApiKey(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="AIzaSy..."
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Your key is stored locally in your browser. Get a free key at <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Google AI Studio</a>.
                  </p>
                </div>

                <div className="bg-blue-900/10 border border-blue-800/30 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-400 mb-1">Privacy Note</h4>
                  <p className="text-sm text-blue-300">
                    This is a client-side application. No data is sent to any server other than Google's Gemini API for processing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard crews={crews} logs={logs} onChangeView={setCurrentView} onSelectCrewForRun={(id) => { setSelectedCrewId(id); setCurrentView(AppView.RUNNER); }} onUpdateCrew={handleUpdateCrew} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;