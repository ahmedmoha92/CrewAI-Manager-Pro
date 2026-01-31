import { GoogleGenAI, Type } from "@google/genai";
import { Agent, Task, RunStep } from "../types";

// Helper to sanitize keys from environment or local storage
export const getApiKey = (): string | null => {
  return localStorage.getItem('gemini_api_key') || (process.env.API_KEY || null);
};

interface ExecutionCallbacks {
  onStepStart: (stepIndex: number) => void;
  onStepComplete: (stepIndex: number, output: string) => void;
  onStepError: (stepIndex: number, error: string) => void;
}

export const executeCrewSequence = async (
  agents: Agent[],
  tasks: Task[],
  inputs: { topic: string },
  callbacks: ExecutionCallbacks
): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API Key is missing. Please add it in Settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const context: string[] = [];
  
  // We use gemini-2.5-flash for speed and reasoning capabilities
  const modelId = "gemini-2.5-flash"; 

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const agent = agents.find(a => a.id === task.agentId);

    if (!agent) {
      callbacks.onStepError(i, "Agent not found for this task.");
      continue;
    }

    callbacks.onStepStart(i);

    try {
      // Constructing the "CrewAI" style prompt
      const previousContext = context.map((c, idx) => `Step ${idx + 1} Result: ${c}`).join("\n\n");
      
      const systemInstruction = `
        You are ${agent.role}.
        Your Goal: ${agent.goal}.
        Backstory: ${agent.backstory}.
        
        You are part of a larger team working on a project.
        Respond professionally and focus strictly on your assigned task.
      `;

      const userPrompt = `
        PROJECT INPUT: ${inputs.topic}

        YOUR TASK:
        ${task.description.replace('{topic}', inputs.topic)}

        EXPECTED OUTPUT FORMAT:
        ${task.expectedOutput}

        CONTEXT FROM PREVIOUS COWORKERS:
        ${previousContext.length > 0 ? previousContext : "No previous context. You are the first to start."}
      `;

      // Use explicit tools if defined, otherwise fallback to simple keyword heuristic for backward compatibility
      let useSearch = false;
      if (agent.tools && Array.isArray(agent.tools)) {
          useSearch = agent.tools.includes('googleSearch');
      } else {
          // Legacy heuristic
          useSearch = task.description.toLowerCase().includes("search") || 
                      task.description.toLowerCase().includes("research") ||
                      task.description.toLowerCase().includes("find");
      }

      const config: any = {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      };

      // Enable tools if research is needed
      if (useSearch) {
        config.tools = [{ googleSearch: {} }];
      }

      const response = await ai.models.generateContent({
        model: modelId,
        contents: userPrompt,
        config: config
      });

      const outputText = response.text || "No output generated.";
      
      // If grounding chunks exist, append sources
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      let finalOutput = outputText;
      
      if (sources && sources.length > 0) {
        const links = sources
            .map((chunk: any) => chunk.web?.uri ? `[${chunk.web.title || 'Source'}](${chunk.web.uri})` : null)
            .filter(Boolean)
            .join(', ');
        if (links) {
            finalOutput += `\n\n**Sources:** ${links}`;
        }
      }

      context.push(finalOutput);
      callbacks.onStepComplete(i, finalOutput);

    } catch (error: any) {
      console.error("Error executing step:", error);
      callbacks.onStepError(i, error.message || "Unknown error occurred");
      throw error; // Stop execution
    }
  }

  return context.join("\n\n---\n\n");
};