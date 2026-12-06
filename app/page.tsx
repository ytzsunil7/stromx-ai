"use client";

import { useState } from "react";
import { ArrowUp, Blocks, Code2, FolderKanban, Globe2, Layers3, Sparkles } from "lucide-react";

const suggestions = [
  "Create a multilingual learning app",
  "Build a task management dashboard",
  "Make a simple ecommerce storefront"
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("Auto detect");

  function startProject() {
    if (!prompt.trim()) return;
    alert("Project brief saved in this preview. AI generation will be connected in the next build step.");
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">s.</span><span>stromx<span className="muted">.ai</span></span></a>
        <button className="new-project" onClick={() => document.getElementById("project-prompt")?.focus()}><Sparkles size={17}/> New project</button>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#"><FolderKanban size={17}/> Projects</a>
        <a className="nav-item" href="#"><Blocks size={17}/> Plugins</a>
        <a className="nav-item" href="#"><Code2 size={17}/> Code tools</a>
        <a className="nav-item" href="#"><Globe2 size={17}/> Languages</a>
        <div className="sidebar-bottom"><div className="avatar">S</div><div><strong>Workspace</strong><small>Starter workspace</small></div></div>
      </aside>

      <section className="main">
        <header className="topbar"><span className="crumb">Workspace <span>/</span> Projects</span><span className="status"><i/> Starter preview</span></header>
        <div className="content">
          <div className="eyebrow"><Sparkles size={14}/> YOUR AI DEVELOPMENT SPACE</div>
          <h1>What do you want<br/><span>to build today?</span></h1>
          <p className="intro">Turn your idea into a working project. Describe it in your own language and choose the tools you need.</p>

          <div className="prompt-card">
            <label htmlFor="project-prompt">Describe your app idea</label>
            <textarea id="project-prompt" value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="I want to build an app that..." />
            <div className="prompt-footer">
              <select aria-label="Project language" value={language} onChange={e => setLanguage(e.target.value)}>
                <option>Auto detect</option><option>English</option><option>हिन्दी</option><option>Español</option><option>العربية</option><option>中文</option><option>Other</option>
              </select>
              <button className="build-button" onClick={startProject} disabled={!prompt.trim()}>Create project <ArrowUp size={16}/></button>
            </div>
          </div>

          <div className="section-heading"><span>GET STARTED</span><span className="line"/></div>
          <div className="suggestions">{suggestions.map((item) => <button key={item} onClick={() => setPrompt(item)}><Layers3 size={16}/><span>{item}</span><span className="arrow">↗</span></button>)}</div>
          <div className="notice">Starter interface only · AI generation, live preview, APK builds and cloud deployment are the next implementation steps.</div>
        </div>
      </section>
    </main>
  );
}
