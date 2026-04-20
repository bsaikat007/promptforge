"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-24 pb-32">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[100px] mix-blend-screen" />
        <div className="absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[100px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm font-medium text-zinc-300 backdrop-blur-md mb-8"
        >
          <Sparkles className="mr-2 h-4 w-4 text-purple-400" />
          <span>PromptForge v1.0 is now open source</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500 mb-6 max-w-4xl"
        >
          The Notion + Figma of AI Prompts
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10"
        >
          Visually build, test, version, A/B test, and share powerful prompts with live previews across multiple LLMs. Built for the modern AI engineering team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/dashboard">
            <Button size="lg" className="h-12 px-8 text-base bg-white text-black hover:bg-zinc-200 rounded-full font-semibold w-full sm:w-auto">
              Start Building Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <a href="https://github.com/PromptForge/promptforge" target="_blank" rel="noopener noreferrer">
            <Button size="lg" variant="outline" className="h-12 px-8 text-base rounded-full border-zinc-800 bg-zinc-950/50 hover:bg-zinc-900 text-white w-full sm:w-auto backdrop-blur-md">
              <Star className="mr-2 h-4 w-4" /> Star on GitHub
            </Button>
          </a>
        </motion.div>

        {/* Browser Mockup Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl rounded-2xl border border-zinc-800 bg-zinc-950/50 p-2 backdrop-blur-sm shadow-2xl shadow-purple-900/20 relative"
        >
          <div className="absolute top-4 left-4 flex gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="h-[400px] md:h-[600px] w-full rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden relative mt-8">
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
             <p className="text-zinc-600 font-medium">Hero Interactive Canvas Demo Placeholder</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
