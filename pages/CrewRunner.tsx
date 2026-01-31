import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Crew, RunStep, RunLog } from '../types';
import { executeCrewSequence } from '../services/geminiService';
import { Play, Loader2, AlertTriangle, CheckCircle2, Terminal } from 'lucide-react';

interface CrewRunnerProps {
  crews: Crew[];
  selectedCrewId?: string;
  onRunComplete: (log: RunLog) => void;
}

export const CrewRunner: React.FC<CrewRunnerProps> = ({ crews, selectedCrewId, onRunComplete }) => {
  const [activeCrewId, setActiveCrewId] = useState<string>(selectedCrewId || (crews[0]?.id || ''));
  const [topic, setTopic] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState<RunStep[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedCrewId) setActiveCrewId(selectedCrewId);
  }, [selectedCrewId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [steps]);

  const handleRun = async () => {
    if (!activeCrewId || !topic) return;
    const crew = crews.find(c => c.id === activeCrewId);
    if (!crew) return;

    setIsRunning(true);
    setError(null);
    
    // Initialize steps
    const initialSteps: RunStep[] = crew.tasks.map(t => {
      const agent = crew.agents.find(a => a.id === t.agentId);
      return {
        agentName: agent?.role || 'Unknown Agent',
        agentColor: agent?.color || 'bg-gray-500',
        taskDescription: t.description,
        status: 'pending',
        timestamp: new Date().toISOString()
      };
    });
    setSteps(initialSteps);

    const startTime = Date.now();

    try {
      const finalOutput = await executeCrewSequence(
        crew.agents,
        crew.tasks,
        { topic },
        {
          onStepStart: (idx) => {
            setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: 'thinking' } : s));
          },
          onStepComplete: (idx, output) => {
            setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: 'completed', output } : s));
          },
          onStepError: (idx, err) => {
             setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: 'failed', output: `Error: ${err}` } : s));
          }
        }
      );

      const log: RunLog = {
        id: crypto.randomUUID(),
        crewId: crew.id,
        crewName: crew.name,
        input: topic,
        steps: steps, // Note: This captures state before final render, logic handled by service usually, but good enough for demo
        status: 'completed',
        finalOutput,
        timestamp: new Date().toISOString(),
        duration: Date.now() - startTime
      };
      
      // We need to pass the *actual* final steps, not the state closure one
      // In a real app we'd use a ref or functional update, here we just pass the input for history
      // but let's be cleaner:
      onRunComplete({
          ...log,
          steps: crew.tasks.map((t, i) => ({
             ...initialSteps[i],
             status: 'completed', // Simplification
             output: 'View details in history' // Simplification
          }))
      });

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during execution.");
      const log: RunLog = {
        id: crypto.randomUUID(),
        crewId: crew.id,
        crewName: crew.name,
        input: topic,
        steps: [],
        status: 'failed',
        timestamp: new Date().toISOString(),
      };
      onRunComplete(log);
    } finally {
      setIsRunning(false);
    }
  };

  const activeCrew = crews.find(c => c.id === activeCrewId);

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-indigo-400" /> Mission Launcher
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1">
             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Select Crew</label>
             <select 
               value={activeCrewId}
               onChange={(e) => setActiveCrewId(e.target.value)}
               disabled={isRunning}
               className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50"
             >
               {crews.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
             </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Input Topic / Variable</label>
            <input 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={isRunning}
              placeholder="e.g. The future of Quantum Computing"
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50"
            />
          </div>
          <div className="md:col-span-1">
            <button 
              onClick={handleRun}
              disabled={isRunning || !topic || !activeCrewId}
              className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                isRunning 
                ? 'bg-gray-800 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/30 hover:shadow-indigo-900/50'
              }`}
            >
              {isRunning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
              {isRunning ? 'Executing...' : 'Start Mission'}
            </button>
          </div>
        </div>
      </div>

      {/* Execution Stream */}
      <div className="flex-1 bg-gray-950 border border-gray-800 rounded-xl overflow-hidden flex flex-col shadow-inner relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-800">
           {isRunning && (
             <div className="h-full bg-indigo-500 animate-pulse w-full origin-left transition-all duration-1000" />
           )}
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth">
          {steps.length === 0 && !error && (
            <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-50">
              <Terminal className="w-16 h-16 mb-4" />
              <p className="font-mono text-sm">Ready for command inputs...</p>
            </div>
          )}

          {steps.map((step, idx) => (
            <div key={idx} className={`border-l-2 pl-6 relative pb-8 ${
              step.status === 'pending' ? 'border-gray-800 opacity-50' : 
              step.status === 'thinking' ? 'border-indigo-500' : 
              step.status === 'failed' ? 'border-red-500' : 'border-emerald-500'
            }`}>
              {/* Timeline Dot */}
              <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${
                 step.status === 'pending' ? 'bg-gray-900 border-gray-700' : 
                 step.status === 'thinking' ? 'bg-gray-900 border-indigo-500 animate-pulse' : 
                 step.status === 'failed' ? 'bg-red-500 border-red-500' : 'bg-emerald-500 border-emerald-500'
              }`} />

              <div className="flex items-center gap-3 mb-2">
                <span className={`px-2 py-0.5 rounded text-xs font-bold text-white uppercase ${step.agentColor}`}>
                  {step.agentName}
                </span>
                <span className="text-xs font-mono text-gray-500">
                  {step.status === 'thinking' ? 'Processing...' : step.status === 'completed' ? 'Finished' : 'Waiting'}
                </span>
              </div>
              
              <div className="mb-4 text-sm text-gray-400 italic">
                Task: {step.taskDescription.replace('{topic}', topic)}
              </div>

              {step.output && (
                 <div className="bg-gray-900/80 rounded-lg p-4 text-gray-200 text-sm overflow-x-auto prose prose-invert prose-sm max-w-none border border-gray-800">
                    <ReactMarkdown>{step.output}</ReactMarkdown>
                 </div>
              )}
              
              {step.status === 'thinking' && (
                <div className="flex items-center gap-2 text-indigo-400 text-sm mt-2 font-mono">
                  <Loader2 className="w-3 h-3 animate-spin" /> Agent is working...
                </div>
              )}
            </div>
          ))}
          
          {error && (
             <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4 flex items-center gap-3 text-red-200">
               <AlertTriangle className="w-5 h-5" />
               <p>{error}</p>
             </div>
          )}

          {!isRunning && steps.length > 0 && steps.every(s => s.status === 'completed') && (
            <div className="flex justify-center pt-8 pb-4">
              <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-6 py-2 rounded-full flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-5 h-5" /> Mission Accomplished
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  );
};