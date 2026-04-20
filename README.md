<div align="center">
  <img src="https://img.shields.io/badge/Status-Alpha-purple.svg" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License" />
  <img src="https://img.shields.io/badge/Next.js-15-black.svg" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38B2AC.svg" alt="Tailwind CSS" />
  <br />
  <br />
  <h1>🔨 PromptForge</h1>
  <p><b>The Notion + Figma of AI Prompts</b></p>
  <p>Visually build, test, version, A/B test, and share powerful prompts with live previews across multiple LLMs.</p>
  <br />
  
  [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FPromptForge%2Fpromptforge)
  
  <br />
  <i>If you like PromptForge, please consider starring the repository! 🌟</i>
</div>

<hr />

## ✨ Features

- 🎨 **Visual Node Canvas** — Drag and drop blocks to build complex prompt chains and variable injections.
- ⚡ **Multi-Model Live Previews** — Test prompts against OpenAI, Anthropic, Gemini, and Local models simultaneously.
- 🌳 **Versioning & A/B Testing** — Git-like version control with beautiful diffs and performance metrics.
- 📦 **One-Click Export** — Export directly to LangChain, LlamaIndex, or Vercel AI SDK.
- 💅 **Premium Aesthetic** — Buttery smooth interactions, dark mode first, and micro-animations.

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/PromptForge/promptforge.git
cd promptforge
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
Copy the `.env.example` to `.env.local` and add your API keys:
```bash
cp .env.example .env.local
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠 Tech Stack (2026 Best Practices)

- **Framework:** Next.js 15+ (App Router, Server Components)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui + Framer Motion
- **State Management:** Zustand
- **Database:** Drizzle ORM + PostgreSQL/LibSQL
- **Deployment:** Vercel

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for more details.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
