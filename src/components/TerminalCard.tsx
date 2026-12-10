import { useState } from "react";

export function TerminalCard() {
  const [tab, setTab] = useState<"about" | "stack">("about");

  return (
    <div className="rounded-xl border border-white/15 bg-[#101010]/95 shadow-[0_20px_60px_rgba(0,0,0,0.65)] overflow-hidden neon-shadow transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
      {/* Barra do terminal */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#181818]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#00FF00]" />
        </div>
        <div className="flex items-center gap-1 font-mono-code text-xs">
          <button
            type="button"
            onClick={() => setTab("about")}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              tab === "about"
                ? "bg-[#00FF00] text-[#141414] font-bold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            about.json
          </button>
          <button
            type="button"
            onClick={() => setTab("stack")}
            className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
              tab === "stack"
                ? "bg-[#00FF00] text-[#141414] font-bold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            agents.ts
          </button>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-5 sm:p-6 font-mono-code text-xs sm:text-sm leading-relaxed overflow-x-auto">
        {tab === "about" ? (
          <pre className="text-zinc-300">
            <code>
              <span className="text-[#00FF00]">$</span> cat about.json{"\n\n"}
              {"{\n"}
              {"  "}
              <span className="text-[#00FF00]">"name"</span>:{" "}
              <span className="text-white">"Diogo Lobato"</span>,{"\n"}
              {"  "}
              <span className="text-[#00FF00]">"role"</span>:{" "}
              <span className="text-white">"Fullstack Dev &amp; AI Agents"</span>,{"\n"}
              {"  "}
              <span className="text-[#00FF00]">"location"</span>:{" "}
              <span className="text-white">"Belém, PA"</span>,{"\n"}
              {"  "}
              <span className="text-[#00FF00]">"education"</span>:{" "}
              <span className="text-white">"ADS + Ciência da Computação"</span>,{"\n"}
              {"  "}
              <span className="text-[#00FF00]">"focus"</span>: [
              <span className="text-emerald-300">"React"</span>,{" "}
              <span className="text-emerald-300">"APIs"</span>,{" "}
              <span className="text-emerald-300">"MCP"</span>,{" "}
              <span className="text-emerald-300">"RAG"</span>]{"\n"}
              {"}"}
            </code>
          </pre>
        ) : (
          <pre className="text-zinc-300">
            <code>
              <span className="text-[#00FF00]">$</span> cat agents.ts{"\n\n"}
              <span className="text-zinc-400">export const</span>{" "}
              <span className="text-[#00FF00]">capabilities</span> = {"{\n"}
              {"  "}agents: [<span className="text-white">"Coding Agents"</span>,{" "}
              <span className="text-white">"Custom Skills"</span>],{"\n"}
              {"  "}protocols: [<span className="text-white">"MCP"</span>,{" "}
              <span className="text-white">"RAG"</span>,{" "}
              <span className="text-white">"REST APIs"</span>],{"\n"}
              {"  "}frontend: [<span className="text-white">"React"</span>,{" "}
              <span className="text-white">"TypeScript"</span>,{" "}
              <span className="text-white">"Tailwind"</span>],{"\n"}
              {"  "}design: [<span className="text-white">"Photoshop"</span>,{" "}
              <span className="text-white">"Illustrator"</span>]
              {"\n"}
              {"};"}
            </code>
          </pre>
        )}
        <div className="mt-4 flex items-center gap-1.5 text-[#00FF00]">
          <span>$</span>
          <span className="inline-block w-2 h-4 bg-[#00FF00] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
