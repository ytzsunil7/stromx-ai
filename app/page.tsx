"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import type { User } from "@supabase/supabase-js";
import { ArrowUp, Blocks, Code2, FolderKanban, Globe2, Layers3, LogOut, Plus, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Project = {
  id: string;
  name: string;
  prompt: string;
  target_platform: string;
  status: string;
  created_at: string;
};

const suggestions = [
  "Create a multilingual learning app",
  "Build a task management dashboard",
  "Make a simple ecommerce storefront"
];

export default function Home() {
  const supabase = useMemo(() => {
    try {
      return createClient();
    } catch {
      return null;
    }
  }, []);

  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("web");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase.auth.getUser().then(({ data, error: authError }) => {
      if (!active) return;
      if (authError) setError(authError.message);
      setUser(data.user);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setMessage("");
      setError("");
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !user) {
      setProjects([]);
      return;
    }

    let active = true;
    supabase
      .from("projects")
      .select("id, name, prompt, target_platform, status, created_at")
      .order("created_at", { ascending: false })
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) setError(queryError.message);
        else setProjects((data ?? []) as Project[]);
      });

    return () => {
      active = false;
    };
  }, [supabase, user]);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    setMessage("");

    const result = isSignUp
      ? await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: "https://stromx-ai.onrender.com/auth/callback"
          }
        })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });

    setBusy(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (isSignUp && !result.data.session) {
      setMessage("Account request received. Check your email to confirm, then sign in.");
    } else {
      setMessage(isSignUp ? "Account created successfully." : "Signed in successfully.");
    }
  }

  async function saveProject() {
    if (!supabase || !user || !prompt.trim()) return;
    setBusy(true);
    setError("");
    setMessage("");

    const name = prompt.trim().split("\n")[0].slice(0, 120) || "Untitled project";
    const { data, error: insertError } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        name,
        prompt: prompt.trim(),
        target_platform: platform,
        framework: "auto"
      })
      .select("id, name, prompt, target_platform, status, created_at")
      .single();

    setBusy(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }

    setProjects((current) => [data as Project, ...current]);
    setPrompt("");
    setMessage("Project brief saved to your workspace.");
  }

  async function signOut() {
    if (!supabase) return;
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) setError(signOutError.message);
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark">s.</span><span>stromx<span className="muted">.ai</span></span></a>
        <button className="new-project" onClick={() => document.getElementById("project-prompt")?.focus()}><Sparkles size={17}/> New project</button>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#projects"><FolderKanban size={17}/> Projects</a>
        <a className="nav-item" href="#setup"><Blocks size={17}/> Plugins</a>
        <a className="nav-item" href="#setup"><Code2 size={17}/> Code tools</a>
        <a className="nav-item" href="#setup"><Globe2 size={17}/> Languages</a>
        <div className="sidebar-bottom">
          <div className="avatar">{user?.email?.slice(0, 1).toUpperCase() ?? "S"}</div>
          <div><strong>{user ? user.email : "Workspace"}</strong><small>{user ? "Connected account" : "Supabase connected"}</small></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <span className="crumb">Workspace <span>/</span> Projects</span>
          <span className="status"><i/> {user ? "Account connected" : "Backend ready"}</span>
        </header>

        <div className="content">
          <div className="eyebrow"><Sparkles size={14}/> YOUR AI DEVELOPMENT SPACE</div>
          <h1>What do you want<br/><span>to build today?</span></h1>
          <p className="intro">Turn your idea into a project workspace. Sign in to save your projects securely and access them later.</p>

          {!supabase ? (
            <div className="auth-card">
              <strong>Supabase configuration needed</strong>
              <p>Add the project URL and publishable key to your hosting environment, then redeploy.</p>
            </div>
          ) : !user ? (
            <form className="auth-card" onSubmit={handleAuth}>
              <div className="auth-heading">{isSignUp ? "Create your account" : "Sign in to stromx.ai"}</div>
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com"/>
              <label htmlFor="password">Password</label>
              <input id="password" type="password" autoComplete={isSignUp ? "new-password" : "current-password"} minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters"/>
              <button className="build-button auth-submit" type="submit" disabled={busy}>{busy ? "Please wait..." : isSignUp ? "Create account" : "Sign in"} <ArrowUp size={16}/></button>
              <button className="text-button" type="button" onClick={() => { setIsSignUp((value) => !value); setMessage(""); setError(""); }}>{isSignUp ? "Already have an account? Sign in" : "New here? Create an account"}</button>
            </form>
          ) : (
            <>
              <div className="account-row">
                <span>Signed in as <strong>{user.email}</strong></span>
                <button className="text-button signout" onClick={signOut}><LogOut size={14}/> Sign out</button>
              </div>
              <div className="prompt-card">
                <label htmlFor="project-prompt">Describe your app idea</label>
                <textarea id="project-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="I want to build an app that..."/>
                <div className="prompt-footer">
                  <select aria-label="Target platform" value={platform} onChange={(event) => setPlatform(event.target.value)}>
                    <option value="web">Web app</option>
                    <option value="android">Android</option>
                    <option value="ios">iOS</option>
                    <option value="desktop">Desktop</option>
                    <option value="multi">Multiple platforms</option>
                  </select>
                  <button className="build-button" onClick={saveProject} disabled={!prompt.trim() || busy}>{busy ? "Saving..." : "Save project"} <ArrowUp size={16}/></button>
                </div>
              </div>
              <div className="section-heading"><span>GET STARTED</span><span className="line"/></div>
              <div className="suggestions">{suggestions.map((item) => <button key={item} onClick={() => setPrompt(item)}><Layers3 size={16}/><span>{item}</span><span className="arrow">↗</span></button>)}</div>
              <div className="section-heading" id="projects"><span>YOUR PROJECTS ({projects.length})</span><span className="line"/></div>
              {projects.length === 0 ? (
                <div className="empty-state"><Plus size={18}/><span>Your saved projects will appear here.</span></div>
              ) : (
                <div className="project-list">{projects.map((project) => (
                  <article className="project-item" key={project.id}>
                    <div className="project-icon"><Code2 size={17}/></div>
                    <div className="project-copy"><strong>{project.name}</strong><small>{project.target_platform} · {new Date(project.created_at).toLocaleDateString()}</small><p>{project.prompt}</p></div>
                    <span className="project-status">{project.status}</span>
                  </article>
                ))}</div>
              )}
            </>
          )}

          {message && <div className="feedback success" role="status">{message}</div>}
          {error && <div className="feedback error" role="alert">{error}</div>}
          <div className="notice" id="setup">Database and account sign-in are connected. AI code generation, live preview, APK builds and cloud deployment are the next build stages.</div>
        </div>
      </section>
    </main>
  );
}
