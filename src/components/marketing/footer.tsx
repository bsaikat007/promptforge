import Link from "next/link";
import { Hammer } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Hammer className="h-5 w-5 text-purple-500" />
            <span className="font-bold text-lg">PromptForge</span>
          </div>
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} PromptForge Inc. Built for the open source community.
          </p>
          <div className="flex gap-4 text-sm text-zinc-500">
            <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link href="https://github.com/PromptForge/promptforge" className="hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="hover:text-white transition-colors">Discord</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
