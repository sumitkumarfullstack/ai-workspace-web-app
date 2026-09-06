import React, { useState } from "react";

const tools = [
  "AI Chat",
  "Content Generator",
  "Document Summary",
  "Smart Assistant",
];

export default function AIWorkspace() {
  const [prompt, setPrompt] = useState("");

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    console.log("AI request:", prompt);
  };

  return (
    <main>
      <header>
        <h1>AI Workspace</h1>
        <p>
          Generate content, summarize information, and automate everyday
          workflows with AI.
        </p>
      </header>

      <section>
        <h2>AI Tools</h2>

        {tools.map((tool) => (
          <button key={tool}>{tool}</button>
        ))}
      </section>

      <section>
        <h2>Ask AI</h2>

        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask AI to generate, summarize, analyze, or explain..."
        />

        <button onClick={handleGenerate}>Generate</button>
      </section>
    </main>
  );
}
