import { Hammer, Settings, LayoutDashboard, History, Share2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-950 flex flex-col">
        <div className="h-16 flex items-center px-4 border-b border-zinc-800">
          <Link href="/" className="flex items-center space-x-2">
            <Hammer className="h-5 w-5 text-purple-500" />
            <span className="font-bold text-lg text-white">PromptForge</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-zinc-900 text-white font-medium">
            <LayoutDashboard className="h-4 w-4" />
            Workspace
          </Link>
          <Link href="/dashboard/history" className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900/50 font-medium transition-colors">
            <History className="h-4 w-4" />
            History & A/B
          </Link>
          <Link href="/dashboard/shared" className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900/50 font-medium transition-colors">
            <Share2 className="h-4 w-4" />
            Shared Templates
          </Link>
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900/50 font-medium transition-colors">
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <h1 className="font-semibold text-white">Untitled Prompt</h1>
            <span className="px-2 py-0.5 rounded text-xs bg-zinc-800 text-zinc-400 font-mono">v1.0.0</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="h-8 border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white">
              Export
            </Button>
            <Button size="sm" className="h-8 bg-purple-600 hover:bg-purple-700 text-white">
              Save Prompt
            </Button>
          </div>
        </header>

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto bg-zinc-950/30">
          {children}
        </div>
      </main>
    </div>
  );
}
