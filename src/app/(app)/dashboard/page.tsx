"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Play, Sparkles, Plus, GripVertical, CheckCircle2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");

  const handleRun = () => {
    setIsRunning(true);
    setOutput("");
    setTimeout(() => {
      setIsRunning(false);
      setOutput("This is a simulated response from the AI model showing how butter-smooth the transition can be. Notice the micro-animations when you run the prompt.");
    }, 1500);
  };

  return (
    <div className="flex h-full w-full">
      {/* Canvas Area */}
      <div className="flex-1 flex flex-col p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Visual Canvas</h2>
          <Button variant="outline" size="sm" className="border-zinc-800 text-zinc-300">
            <Plus className="h-4 w-4 mr-2" /> Add Block
          </Button>
        </div>

        <div className="space-y-4 max-w-3xl">
          {/* System Prompt Block */}
          <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="bg-zinc-900 border-zinc-800 p-0 overflow-hidden">
              <div className="bg-zinc-950/50 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-zinc-500 cursor-move" />
                  <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">System Setup</span>
                </div>
              </div>
              <div className="p-4">
                <Textarea 
                  defaultValue="You are an expert copywriter. Maintain a professional yet enthusiastic tone."
                  className="bg-transparent border-0 focus-visible:ring-0 resize-none p-0 min-h-[60px] text-zinc-300"
                />
              </div>
            </Card>
          </motion.div>

          {/* User Input Block */}
          <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-zinc-900 border-zinc-800 p-0 overflow-hidden">
              <div className="bg-zinc-950/50 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-zinc-500 cursor-move" />
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">User Message</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded">Variables: {`{{topic}}`}</span>
                </div>
              </div>
              <div className="p-4">
                <Textarea 
                  defaultValue="Write a compelling landing page headline for a product called PromptForge. The topic is {{topic}}."
                  className="bg-transparent border-0 focus-visible:ring-0 resize-none p-0 min-h-[80px] text-zinc-300"
                />
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Live Test Panel */}
      <div className="w-[450px] border-l border-zinc-800 bg-zinc-950/50 flex flex-col backdrop-blur-sm">
        <div className="h-14 border-b border-zinc-800 flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-zinc-400" />
            <span className="font-medium text-sm text-zinc-300">Live Preview</span>
          </div>
          <select className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs rounded-md px-2 py-1 outline-none">
            <option>GPT-4o</option>
            <option>Claude 3.5 Sonnet</option>
            <option>Gemini 1.5 Pro</option>
          </select>
        </div>
        
        <div className="p-4 border-b border-zinc-800">
          <div className="mb-2">
            <label className="text-xs text-zinc-500 font-medium">Variables</label>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400 w-16">topic:</span>
              <input type="text" defaultValue="AI Prompt Engineering" className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-sm text-zinc-300 focus:border-purple-500 outline-none" />
            </div>
          </div>
          
          <Button 
            onClick={handleRun} 
            disabled={isRunning}
            className="w-full mt-4 bg-white hover:bg-zinc-200 text-black font-medium"
          >
            {isRunning ? (
              <span className="flex items-center"><Sparkles className="animate-spin h-4 w-4 mr-2" /> Generating...</span>
            ) : (
              <span className="flex items-center"><Play className="h-4 w-4 mr-2" /> Run Prompt</span>
            )}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {isRunning ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-3/4 bg-zinc-800/50" />
              <Skeleton className="h-4 w-full bg-zinc-800/50" />
              <Skeleton className="h-4 w-5/6 bg-zinc-800/50" />
            </div>
          ) : output ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="prose prose-invert prose-sm"
            >
              <div className="flex items-center gap-2 mb-3 text-green-400 text-xs font-medium">
                <CheckCircle2 className="h-3 w-3" /> Generated in 1.2s
              </div>
              <p className="text-zinc-300 leading-relaxed">{output}</p>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600">
              <Sparkles className="h-8 w-8 mb-2 opacity-20" />
              <p className="text-sm">Click run to test your prompt</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
