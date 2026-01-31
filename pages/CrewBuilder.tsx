import React, { useState } from 'react';
import { Crew, Agent, Task } from '../types';
import { Plus, Trash2, Save, ArrowRight, User, ListTodo, AlertCircle, Search, Sparkles } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface CrewBuilderProps {
  onSave: (crew: Crew) => void;
  onCancel: () => void;
}

const COLORS = [
  'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-yellow-500', 
  'bg-lime-500', 'bg-green-500', 'bg-emerald-500', 'bg-teal-500', 
  'bg-cyan-500', 'bg-sky-500', 'bg-blue-500', 'bg-indigo-500', 
  'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500', 'bg-pink-500', 'bg-rose-500'
];

export const CrewBuilder: React.FC<CrewBuilderProps> = ({ onSave, onCancel }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: uuidv4(),
      name: 'Lead Researcher',
      role: 'Senior Researcher',
      goal: 'Uncover groundbreaking information',
      backstory: 'An expert with 10 years of experience in data analysis.',
      color: 'bg-blue-500',
      tools: ['googleSearch']
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: uuidv4(),
      description: 'Research the latest trends in {topic}',
      expectedOutput: 'A bulleted list of top 5 trends',
      agentId: agents[0].id
    }
  ]);

  const addAgent = () => {
    setAgents([...agents, {
      id: uuidv4(),
      name: `Agent ${agents.length + 1}`,
      role: '',
      goal: '',
      backstory: '',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      tools: []
    }]);
  };

  const removeAgent = (id: string) => {
    if (agents.length === 1) return;
    setAgents(agents.filter(a => a.id !== id));
    // Reset tasks assigned to this agent
    setTasks(tasks.map(t => t.agentId === id ? { ...t, agentId: agents[0].id } : t));
  };

  const updateAgent = (id: string, field: keyof Agent, value: any) => {
    setAgents(agents.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const toggleAgentTool = (id: string, tool: string) => {
    const agent = agents.find(a => a.id === id);
    if (!agent) return;
    const currentTools = agent.tools || [];
    const newTools = currentTools.includes(tool)
      ? currentTools.filter(t => t !== tool)
      : [...currentTools, tool];
    updateAgent(id, 'tools', newTools);
  };

  const addTask = () => {
    setTasks([...tasks, {
      id: uuidv4(),
      description: '',
      expectedOutput: '',
      agentId: agents[0].id
    }]);
  };

  const removeTask = (id: string) => {
    if (tasks.length === 1) return;
    setTasks(tasks.filter(t => t.id !== id));
  };

  const updateTask = (id: string, field: keyof Task, value: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const handleSave = () => {
    if (!name) return alert("Please name your crew");
    onSave({
      id: uuidv4(),
      name,
      description,
      agents,
      tasks,
      createdAt: new Date().toISOString()
    });
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Assemble Crew</h2>
          <p className="text-gray-400">Step {step} of 2: {step === 1 ? 'Define Agents' : 'Assign Tasks'}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">
            Cancel
          </button>
          {step === 1 ? (
            <button 
              onClick={() => setStep(2)} 
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={() => setStep(1)} 
                className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                Back
              </button>
              <button 
                onClick={handleSave} 
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> Save Crew
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-10">
        
        {/* Crew Metadata (Always Visible but compact) */}
        <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Crew Name</label>
              <input 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="e.g. Market Research Team"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Description (Optional)</label>
              <input 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="Brief purpose of this crew..."
              />
            </div>
          </div>
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-400" /> Agents Configuration
              </h3>
              <button onClick={addAgent} className="text-sm bg-gray-800 hover:bg-gray-700 text-indigo-300 px-3 py-1.5 rounded-lg border border-indigo-500/30 transition-all flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add Agent
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {agents.map((agent, idx) => (
                <div key={agent.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 relative group hover:border-gray-700 transition-colors shadow-sm">
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => removeAgent(agent.id)} className="text-gray-500 hover:text-red-400 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-8 h-8 rounded-full ${agent.color} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                      {agent.role.charAt(0) || 'A'}
                    </div>
                    <div>
                      <span className="font-mono text-xs text-gray-500 block">Agent #{idx + 1}</span>
                      <span className="text-white font-semibold">{agent.role || 'Unnamed Agent'}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Role</label>
                      <input 
                        value={agent.role}
                        onChange={(e) => updateAgent(agent.id, 'role', e.target.value)}
                        className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white mt-1 focus:border-indigo-500 outline-none"
                        placeholder="e.g. Senior Researcher"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Goal</label>
                      <input 
                        value={agent.goal}
                        onChange={(e) => updateAgent(agent.id, 'goal', e.target.value)}
                        className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white mt-1 focus:border-indigo-500 outline-none"
                        placeholder="e.g. Find key market trends"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Agent Backstory</label>
                      <textarea 
                        value={agent.backstory}
                        onChange={(e) => updateAgent(agent.id, 'backstory', e.target.value)}
                        rows={3}
                        className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white mt-1 focus:border-indigo-500 outline-none resize-none"
                        placeholder="Describe the agent's background, expertise, and personality to better guide the AI..."
                      />
                    </div>
                    
                    <div className="pt-2">
                       <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-2">Resources: Google API Application</label>
                       <div className="flex gap-2">
                         <button 
                           onClick={() => toggleAgentTool(agent.id, 'googleSearch')}
                           className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all ${
                             agent.tools?.includes('googleSearch') 
                               ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-300' 
                               : 'bg-gray-950 border-gray-800 text-gray-500 hover:border-gray-700'
                           }`}
                         >
                           <Search className="w-3.5 h-3.5" />
                           Google Search API
                           {agent.tools?.includes('googleSearch') && <Sparkles className="w-3 h-3 text-amber-400" />}
                         </button>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
             <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-emerald-400" /> Workflow & Tasks
              </h3>
              <button onClick={addTask} className="text-sm bg-gray-800 hover:bg-gray-700 text-emerald-300 px-3 py-1.5 rounded-lg border border-emerald-500/30 transition-all flex items-center gap-1">
                <Plus className="w-3 h-3" /> Add Task
              </button>
            </div>

            <div className="space-y-4">
              {tasks.map((task, idx) => (
                <div key={task.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex gap-4">
                  <div className="flex flex-col items-center gap-2 pt-2">
                    <div className="w-6 h-6 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-xs font-mono text-gray-300">
                      {idx + 1}
                    </div>
                    {idx !== tasks.length - 1 && <div className="w-px h-full bg-gray-800" />}
                  </div>

                  <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                       <div className="w-full max-w-md">
                         <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-1">Assigned Agent</label>
                         <select 
                            value={task.agentId}
                            onChange={(e) => updateTask(task.id, 'agentId', e.target.value)}
                            className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white focus:border-indigo-500 outline-none"
                         >
                           {agents.map(a => (
                             <option key={a.id} value={a.id}>{a.role} ({a.goal.substring(0, 20)}...)</option>
                           ))}
                         </select>
                       </div>
                       <button onClick={() => removeTask(task.id)} className="text-gray-600 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                       </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-1">
                           Description 
                           <span className="text-gray-600 normal-case font-normal">(Use {'{topic}'} for dynamic input)</span>
                        </label>
                        <textarea 
                          value={task.description}
                          onChange={(e) => updateTask(task.id, 'description', e.target.value)}
                          rows={4}
                          className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white mt-1 focus:border-emerald-500 outline-none resize-none font-mono"
                          placeholder="Analyze the dataset regarding {topic}..."
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Expected Output</label>
                         <textarea 
                          value={task.expectedOutput}
                          onChange={(e) => updateTask(task.id, 'expectedOutput', e.target.value)}
                          rows={4}
                          className="w-full bg-gray-950 border border-gray-800 rounded px-3 py-2 text-sm text-white mt-1 focus:border-emerald-500 outline-none resize-none"
                          placeholder="A markdown report summarizing..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-900/10 border border-blue-800/30 p-4 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-400 shrink-0" />
              <p className="text-sm text-blue-300">
                Tasks are executed sequentially. The output of Task 1 is passed as context to Task 2, and so on. Ensure your prompt descriptions reference previous context if needed.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};