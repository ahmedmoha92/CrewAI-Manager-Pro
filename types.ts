export interface Agent {
  id: string;
  name: string;
  role: string;
  goal: string;
  backstory: string;
  color: string;
  tools?: string[];
}

export interface Task {
  id: string;
  description: string;
  expectedOutput: string;
  agentId: string;
}

export interface Crew {
  id: string;
  name: string;
  description: string;
  agents: Agent[];
  tasks: Task[];
  createdAt: string;
  apiToken?: string;
  isDeployed?: boolean;
}

export interface RunLog {
  id: string;
  crewId: string;
  crewName: string;
  input: string;
  steps: RunStep[];
  status: 'running' | 'completed' | 'failed';
  finalOutput?: string;
  timestamp: string;
  duration?: number;
}

export interface RunStep {
  agentName: string;
  agentColor: string;
  taskDescription: string;
  status: 'pending' | 'thinking' | 'completed' | 'failed';
  output?: string;
  timestamp: string;
}

export enum AppView {
  DASHBOARD = 'dashboard',
  BUILDER = 'builder',
  RUNNER = 'runner',
  HISTORY = 'history',
  SETTINGS = 'settings'
}