import React, { useState } from 'react';
import { Crew, RunLog, AppView, Agent } from '../types';
import { Users, Activity, PlayCircle, Clock, Search, BookOpen, Target, Code, X, ChevronRight, LayoutList, Globe, Lock, RefreshCw, Power, Check, Copy, Sparkles } from 'lucide-react';

interface DashboardProps {
  crews: Crew[];
  logs: RunLog[];
  onChangeView: (view: AppView) => void;
  onSelectCrewForRun: (crewId: string) => void;
  onUpdateCrew: (crew: Crew) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ crews, logs, onChangeView, onSelectCrewForRun, onUpdateCrew }) => {
  const [selectedCrew, setSelectedCrew] = useState<Crew | null>(null);
  const [copied, setCopied] = useState(false);

  const completedRuns = logs.filter(l => l.status === 'completed').length;
  const totalAgents = crews.reduce((acc, crew) => acc + crew.agents.length, 0);

  const handleDeploy = () => {
    if (!selectedCrew) return;
    const newToken = 'sk-crew-' + Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2, '0')).join('');
    const updated = {
      ...selectedCrew,
      isDeployed: true,
      apiToken: selectedCrew.apiToken || newToken
    };
    onUpdateCrew(updated);
    setSelectedCrew(updated);
  };

  const handleDeactivate = () => {
    if (!selectedCrew) return;
    const updated = {
      ...selectedCrew,
      isDeployed: false
    };
    onUpdateCrew(updated);
    setSelectedCrew(updated);
  };

  const handleRegenerateToken = () => {
    if (!selectedCrew) return;
    const newToken = 'sk-crew-' + Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2, '0')).join('');
    const updated = {
      ...selectedCrew,
      apiToken: newToken
    };
    onUpdateCrew(updated);
    setSelectedCrew(updated);
    setCopied(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-end border-b border-gray-800 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Mission Control</h2>
          <p className="text-gray-400">Overview of your AI workforce and recent operations.</p>
        </div>
        <button 
          onClick={() => onChangeView(AppView.BUILDER)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-indigo-900/20 flex items-center gap-2"
        >
          <Users className="w-4 h-4" />
          Create New Crew
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Crews', value: crews.length, icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'Total Agents', value: totalAgents, icon: Users, color: 'text-purple-400', bg: 'bg-purple-400/10' },
          { label: 'Total Runs', value: logs.length, icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          { label: 'Successful Missions', value: completedRuns, icon: PlayCircle, color: 'text-amber-400', bg: 'bg-amber-400/10' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-gray-700 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
            </div>
            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Crews List */}
        <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            Available Crews
          </h3>
          
          {crews.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500 py-12 border-2 border-dashed border-gray-800 rounded-xl">
              <p>No crews deployed yet.</p>
              <button onClick={() => onChangeView(AppView.BUILDER)} className="text-indigo-400 hover:text-indigo-300 mt-2 font-medium">Create your first crew &rarr;</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {crews.map(crew => (
                <div key={crew.id} className="group bg-gray-950/50 hover:bg-gray-800 p-5 rounded-xl border border-gray-800 hover:border-indigo-500/50 transition-all cursor-pointer relative"
                     onClick={() => setSelectedCrew(crew)}>
                  
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors flex items-center gap-2">
                        {crew.name}
                        {crew.isDeployed && (
                            <span className="text-[10px] uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold tracking-wide">API Active</span>
                        )}
                      </h4>
                      <p className="text-sm text-gray-400 line-clamp-1">{crew.description || "No description provided."}</p>
                    </div>
                    <div className="flex gap-2">
                         <button 
                            onClick={(e) => { e.stopPropagation(); onSelectCrewForRun(crew.id); }}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 shadow-lg shadow-indigo-900/20"
                        >
                            <PlayCircle className="w-3 h-3" /> Run
                        </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-500 mt-4 border-t border-gray-800/50 pt-3">
                    <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <span>{crew.agents.length} Agents</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <LayoutList className="w-3 h-3" />
                        <span>{crew.tasks.length} Tasks</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto text-indigo-400/70 group-hover:text-indigo-400">
                        <span>View Details</span>
                        <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400" />
            Recent Activity
          </h3>
          
          {logs.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-gray-500 py-12">
              <p>No mission history available.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {logs.slice(0, 5).map(log => (
                <div key={log.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-700">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    log.status === 'completed' ? 'bg-emerald-400' : 
                    log.status === 'failed' ? 'bg-red-400' : 'bg-amber-400 animate-pulse'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate text-sm">{log.crewName}</p>
                    <p className="text-xs text-gray-400 truncate">Input: {log.input}</p>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    {new Date(log.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Crew Details Slide-over/Modal */}
      {selectedCrew && (
        <div className="fixed inset-0 z-50 flex justify-end">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedCrew(null)} />
            <div className="relative w-full max-w-2xl bg-gray-950 border-l border-gray-800 shadow-2xl h-full overflow-y-auto animate-in slide-in-from-right duration-300">
                <div className="p-8">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                                {selectedCrew.name}
                                {selectedCrew.isDeployed && (
                                     <span className="text-xs uppercase bg-emerald-500 text-black px-2 py-0.5 rounded font-bold tracking-wide shadow-lg shadow-emerald-500/20">Active</span>
                                )}
                            </h2>
                            <p className="text-gray-400">{selectedCrew.description}</p>
                        </div>
                        <button onClick={() => setSelectedCrew(null)} className="text-gray-500 hover:text-white transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-8">
                         {/* API Deployment Section */}
                         <div className={`rounded-xl p-6 border transition-all duration-300 ${selectedCrew.isDeployed ? 'bg-gray-900 border-emerald-500/30' : 'bg-gray-900 border-gray-800'}`}>
                             <div className="flex justify-between items-start mb-4">
                                <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                                    <Code className={`w-4 h-4 ${selectedCrew.isDeployed ? 'text-emerald-400' : 'text-gray-400'}`} />
                                    <span className={selectedCrew.isDeployed ? 'text-emerald-400' : 'text-gray-400'}>
                                        API Deployment {selectedCrew.isDeployed ? 'Active' : 'Offline'}
                                    </span>
                                </h3>
                                
                                {selectedCrew.isDeployed ? (
                                    <button 
                                        onClick={handleDeactivate}
                                        className="text-xs bg-red-500/10 text-red-400 hover:bg-red-500/20 px-3 py-1.5 rounded-lg border border-red-500/20 transition-all flex items-center gap-1.5"
                                    >
                                        <Power className="w-3 h-3" /> Deactivate
                                    </button>
                                ) : (
                                    <button 
                                        onClick={handleDeploy}
                                        className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                                    >
                                        <PlayCircle className="w-3 h-3" /> Deploy API
                                    </button>
                                )}
                             </div>

                             {selectedCrew.isDeployed ? (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                                    <div>
                                        <label className="text-xs font-bold text-gray-500 uppercase block mb-1.5">Endpoint URL</label>
                                        <div className="flex items-center bg-gray-950 border border-gray-800 rounded-lg p-3 font-mono text-xs text-indigo-300 select-all">
                                            https://api.crewmanager.app/v1/run/{selectedCrew.id}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label className="text-xs font-bold text-gray-500 uppercase block mb-1.5 flex items-center justify-between">
                                            <span>Secure Token</span>
                                            {copied && <span className="text-emerald-400 flex items-center gap-1 text-[10px]"><Check className="w-3 h-3"/> Copied</span>}
                                        </label>
                                        <div className="flex gap-2">
                                            <div className="flex-1 bg-gray-950 border border-gray-800 rounded-lg p-3 font-mono text-xs text-emerald-400 flex items-center gap-2">
                                                <Lock className="w-3 h-3 text-gray-600" />
                                                {selectedCrew.apiToken}
                                            </div>
                                            <button 
                                                onClick={() => copyToClipboard(selectedCrew.apiToken || '')}
                                                className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-2.5 rounded-lg border border-gray-700 transition-colors"
                                                title="Copy Token"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={handleRegenerateToken}
                                                className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-2.5 rounded-lg border border-gray-700 transition-colors"
                                                title="Regenerate Token"
                                            >
                                                <RefreshCw className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-2">
                                            Include this token in the <code className="text-gray-400">Authorization: Bearer</code> header of your requests.
                                        </p>
                                    </div>
                                </div>
                             ) : (
                                 <p className="text-sm text-gray-500">
                                     Deploy this crew to generate a secure API token. This allows you to trigger research missions programmatically from external applications.
                                 </p>
                             )}
                         </div>

                        {/* Agents Detail */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Users className="w-5 h-5 text-indigo-400" /> Crew Composition
                            </h3>
                            <div className="space-y-6">
                                {selectedCrew.agents.map((agent, idx) => {
                                    // Get tasks for this agent
                                    const agentTasks = selectedCrew.tasks.filter(t => t.agentId === agent.id);

                                    return (
                                    <div key={agent.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
                                        {/* Colored stripe for agent */}
                                        <div className={`absolute top-0 left-0 bottom-0 w-1 ${agent.color}`} />
                                        
                                        <div className="flex flex-col gap-4 pl-3">
                                            {/* Header */}
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full ${agent.color} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                                                        {agent.role.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-white text-lg">{agent.role}</h4>
                                                        <p className="text-xs text-gray-400 font-mono">Agent ID: {agent.id.slice(0, 6)}...</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Resources / Tools */}
                                            <div className="flex flex-col gap-1">
                                                 <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Resources & API Access</span>
                                                 <div className="flex flex-wrap gap-2">
                                                    {agent.tools && agent.tools.includes('googleSearch') ? (
                                                        <span className="bg-indigo-500/10 text-indigo-400 text-xs px-2.5 py-1 rounded-full border border-indigo-500/20 flex items-center gap-1.5 font-medium">
                                                            <Globe className="w-3 h-3" /> 
                                                            Google API Application: Search
                                                        </span>
                                                    ) : (
                                                        <span className="text-gray-600 text-xs italic">No external API resources assigned.</span>
                                                    )}
                                                 </div>
                                            </div>

                                            {/* Goal */}
                                            <div className="bg-gray-950/50 p-3 rounded-lg border border-gray-800/50">
                                                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">Primary Goal</span>
                                                <p className="text-sm text-gray-300">{agent.goal}</p>
                                            </div>
                                            
                                            {/* Backstory */}
                                            <div className="bg-gray-950/50 p-3 rounded-lg border border-gray-800/50">
                                                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block mb-1">Backstory</span>
                                                <p className="text-sm text-gray-300 italic">"{agent.backstory}"</p>
                                            </div>

                                            {/* Assigned Tasks */}
                                            <div>
                                                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
                                                    <Target className="w-3 h-3" /> Assigned Tasks
                                                </span>
                                                {agentTasks.length > 0 ? (
                                                    <ul className="space-y-2">
                                                        {agentTasks.map((task) => (
                                                            <li key={task.id} className="text-sm text-gray-400 flex items-start gap-2 bg-gray-950 p-2 rounded border border-gray-800">
                                                                <span className="mt-1 w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                                                                <span className="line-clamp-2">{task.description}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                ) : (
                                                    <p className="text-xs text-gray-500 italic">No specific tasks assigned currently.</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )})}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-800 flex justify-end">
                        <button 
                            onClick={() => { setSelectedCrew(null); onSelectCrewForRun(selectedCrew.id); }}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-900/20 flex items-center gap-2 w-full justify-center group"
                        >
                            <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" /> 
                            Launch Mission Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};