"use client";

import { motion } from "framer-motion";
import { Layers, Zap, GitBranch, Share2 } from "lucide-react";

const features = [
  {
    name: "Visual Node Canvas",
    description: "Drag and drop blocks to build complex prompt chains, variable injections, and few-shot examples without writing code.",
    icon: Layers,
  },
  {
    name: "Multi-Model Live Previews",
    description: "Test your prompts simultaneously against OpenAI, Anthropic, Gemini, and Local models to compare results instantly.",
    icon: Zap,
  },
  {
    name: "Versioning & A/B Testing",
    description: "Never lose a good prompt again. Git-like version control with beautiful diffs and built-in A/B performance metrics.",
    icon: GitBranch,
  },
  {
    name: "One-Click Export",
    description: "Export your tested prompts directly to LangChain, LlamaIndex, Vercel AI SDK, or raw API code in Python/TypeScript.",
    icon: Share2,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Everything you need to master AI
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Stop pasting prompts in spreadsheets. Start engineering them like software.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-zinc-800 flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.name}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
