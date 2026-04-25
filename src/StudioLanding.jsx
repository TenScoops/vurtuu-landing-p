/* Direction A — Studio (community-snapshot edition)
   "A place for thoughtful creation." Confident modern type, big hero.
   Side panel is a Community Snapshot: rotating member spotlight + live stats.
*/

import { useState, useEffect } from 'react'
import vurtuuLogo from './assets/Vurtuu Logo.svg'
import { supabase } from './lib/supabaseClient'
const StudioLanding = ({ density = "airy" }) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [spotIdx, setSpotIdx] = useState(0);

  const members = [
  {
    ini: "NR", name: "Nandika Rajiv",
    craft: "Marketer",
    credit: "Growth · Brand · Independent",
    quote: "The content seems super relaxing and fun, super different from what's out there right now. People are putting more thought into what they're posting than they would on other platforms."
  },
  {
    ini: "JL", name: "Juhee Lee",
    craft: "Designer",
    credit: "Product · UX · Independent",
    quote: "Super intuitive and simple to use. Feels more intentional and meaningful instead of just random uploads."
  },
  {
    ini: "AA", name: "Ayomikun Ajayi",
    craft: "Marketer",
    credit: "Marketing · Community",
    quote: "The UI looks great and feels very clean. I like how each action to like a post has clear associations (Informative, Delightful, Inspiring)."
  },
  {
    ini: "MS", name: "Maria Spano",
    craft: "Marketer",
    credit: "Marketing · Strategy",
    quote: "Feels like Twitter with more depth."
  },
  {
    ini: "BO", name: "Boa",
    craft: "Designer",
    credit: "Product · Systems",
    quote: "I like that Vurtuu aims to combat AI-driven and low-content problems that social media currently faces."
  }];


  useEffect(() => {
    const id = setInterval(() => setSpotIdx((i) => (i + 1) % members.length), 4600);
    return () => clearInterval(id);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!ok) {
      setStatus("invalid");
      return;
    }
    if (!supabase) {
      setStatus("config");
      return;
    }
    setStatus("sending");
    const { error } = await supabase
      .from("waitlist_signups")
      .insert({ email: trimmed.toLowerCase() });

    if (error) {
      const duplicate =
        error.code === "23505" ||
        /duplicate key|unique constraint/i.test(error.message ?? "");
      if (duplicate) {
        setStatus("success");
        return;
      }
      setStatus("error");
      return;
    }
    setStatus("success");
  };

  const pad = density === "compact" ? "st-compact" : "st-airy";
  const current = members[spotIdx];

  return (
    <div className={`st-root ${pad}`}>
      <style>{`
        .st-root {
          --bg: #faf8f4;
          --panel: #ffffff;
          --ink: #17171a;
          --ink-2: #2e2e33;
          --muted: #706d68;
          --line: #e3dfd6;
          --line-2: #d4cfc3;
          --signal: #c85a2b;
          --ok: #2f6b3a;
          --discord: #5865f2;
          --linkedin: #0a66c2;
          background: var(--bg);
          color: var(--ink);
          font-family: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
          width: 100%;
          min-height: 100%;
          padding: 40px 56px 60px;
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
        }
        .st-airy { padding: 56px 72px 88px; }
        .st-compact { padding: 28px 40px 44px; }

        /* Nav */
        .st-nav {
          display: flex; justify-content: space-between; align-items: center;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--line);
          gap: 24px;
        }
        .st-wm {
          font-family: "Inter Tight", sans-serif;
          font-weight: 600;
          font-size: 22px;
          letter-spacing: -0.025em;
          display: flex; align-items: center; gap: 12px;
        }
        .st-wm-logo {
          height: 32px;
          width: auto;
          display: block;
          object-fit: contain;
          flex-shrink: 0;
        }
        .st-nav-links {
          display: flex; gap: 28px;
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .st-nav-links a {
          color: var(--muted); text-decoration: none;
          transition: color 160ms ease;
        }
        .st-nav-links a:hover { color: var(--ink); }

        .st-nav-right {
          display: flex; align-items: center; gap: 10px;
        }
        .st-icon-btn {
          width: 38px; height: 38px;
          display: inline-flex; align-items: center; justify-content: center;
          border: 1px solid var(--line-2);
          border-radius: 999px;
          color: var(--ink-2);
          text-decoration: none;
          transition: background 160ms ease, color 160ms ease, border-color 160ms ease, transform 160ms ease;
        }
        .st-icon-btn:hover { transform: translateY(-1px); }
        .st-icon-btn.discord:hover { background: var(--discord); color: #fff; border-color: var(--discord); }
        .st-icon-btn.linkedin:hover { background: var(--linkedin); color: #fff; border-color: var(--linkedin); }
        .st-icon-btn svg { width: 16px; height: 16px; }

        .st-nav-cta {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 9px 14px;
          border: 1px solid var(--ink);
          color: var(--ink);
          text-decoration: none;
          border-radius: 2px;
          transition: background 160ms ease, color 160ms ease;
        }
        .st-nav-cta:hover { background: var(--ink); color: var(--bg); }

        /* Status row */
        .st-status {
          display: flex; gap: 28px;
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--muted);
          padding: 14px 0 34px;
          align-items: center;
        }
        .st-compact .st-status { padding: 10px 0 22px; }
        .st-status .dot {
          width: 6px; height: 6px; border-radius: 50%; background: var(--signal);
          display: inline-block; margin-right: 8px;
          animation: st-pulse 1.8s ease-in-out infinite;
        }
        @keyframes st-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

        /* Hero */
        .st-hero {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 72px;
          align-items: end;
          padding-bottom: 48px;
          border-bottom: 1px solid var(--line);
        }
        .st-compact .st-hero { gap: 40px; padding-bottom: 28px; }

        .st-eyebrow {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 22px;
          display: inline-flex; align-items: center; gap: 10px;
        }
        .st-eyebrow .chip {
          display: inline-block;
          padding: 3px 8px;
          border: 1px solid var(--line-2);
          border-radius: 2px;
          color: var(--ink);
          background: transparent;
        }
        .st-h1 {
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: clamp(60px, 7.2vw, 120px);
          line-height: 0.95;
          letter-spacing: -0.04em;
          margin: 0 0 28px;
          color: var(--ink);
          text-wrap: balance;
        }
        .st-h1 em {
          font-family: "Newsreader", Georgia, serif;
          font-style: italic;
          font-weight: 400;
          letter-spacing: -0.03em;
        }
        .st-compact .st-h1 { font-size: clamp(48px, 5.6vw, 84px); margin-bottom: 20px; }

        .st-deck {
          font-size: 19px;
          line-height: 1.52;
          color: var(--ink-2);
          max-width: 76ch;
          margin: 0 0 36px;
          text-wrap: pretty;
          font-weight: 400;
        }
        .st-compact .st-deck { font-size: 17px; margin-bottom: 22px; }

        /* Signup */
        .st-signup {
          display: flex;
          align-items: stretch;
          background: #fff;
          border: 1px solid var(--line-2);
          padding: 6px 6px 6px 18px;
          max-width: 520px;
          border-radius: 4px;
          transition: border-color 200ms ease;
        }
        .st-signup:focus-within { border-color: var(--ink); }
        .st-signup input {
          flex: 1;
          border: 0;
          background: transparent;
          padding: 12px 0;
          font-family: "Inter Tight", sans-serif;
          font-size: 16px;
          color: var(--ink);
          outline: none;
        }
        .st-signup input::placeholder { color: var(--muted); }
        .st-signup button {
          border: 0;
          background: var(--ink);
          color: var(--bg);
          padding: 0 18px;
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 2px;
          transition: background 160ms ease, transform 160ms ease;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .st-signup button:hover { background: #000; transform: translateX(1px); }
        .st-signup .arr { transition: transform 160ms ease; }
        .st-signup button:hover .arr { transform: translateX(3px); }
        .st-signup button:disabled {
          opacity: 0.55;
          cursor: not-allowed;
          transform: none;
        }
        .st-signup button:disabled:hover { background: var(--ink); transform: none; }
        .st-signup button:disabled:hover .arr { transform: none; }

        .st-note {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 14px;
          min-height: 14px;
        }
        .st-note.invalid { color: var(--signal); }
        .st-note.success { color: var(--ok); }
        .st-note.error, .st-note.config { color: var(--signal); }

        /* Community snapshot panel */
        .st-panel {
          background: var(--panel);
          border: 1px solid var(--line-2);
          border-radius: 6px;
          overflow: hidden;
          box-shadow: 0 1px 0 rgba(0,0,0,0.02), 0 20px 40px -24px rgba(0,0,0,0.1);
          display: flex; flex-direction: column;
        }
        .st-panel-bar {
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--line);
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
          background: #fbf9f5;
        }
        .st-panel-bar .live {
          display: inline-flex; align-items: center; gap: 8px;
          color: var(--ink-2);
        }
        .st-panel-bar .live .pd {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--ok);
          animation: st-pulse 1.8s ease-in-out infinite;
        }

        .st-panel-body {
          padding: 28px;
          flex: 1;
          display: flex; flex-direction: column;
        }
        .st-panel-eye {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 18px;
        }

        .st-spot {
          display: flex; gap: 16px; align-items: flex-start;
          margin-bottom: 20px;
          transition: opacity 400ms ease, transform 400ms ease;
        }
        .st-spot-avatar {
          width: 48px; height: 48px; border-radius: 50%;
          background: linear-gradient(135deg, #d8c8ac, #8a7a62);
          color: #fff;
          display: inline-flex; align-items: center; justify-content: center;
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 15px;
          letter-spacing: -0.02em;
          flex-shrink: 0;
        }
        .st-spot-name {
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 17px;
          letter-spacing: -0.015em;
          color: var(--ink);
          display: flex; align-items: center; gap: 10px;
        }
        .st-spot-name .verified {
          width: 14px; height: 14px;
          background: var(--ok);
          border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
        }
        .st-spot-craft {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--signal);
          margin-top: 4px;
        }
        .st-spot-credit {
          font-size: 13px;
          color: var(--muted);
          margin-top: 2px;
        }
        .st-quote {
          font-family: "Newsreader", Georgia, serif;
          font-style: italic;
          font-size: 20px;
          line-height: 1.42;
          color: var(--ink);
          letter-spacing: -0.005em;
          text-wrap: pretty;
          margin: 0 0 22px;
          padding: 0 4px 0 0;
          flex: 1;
        }
        .st-quote::before { content: "“"; color: var(--signal); margin-right: 1px; }
        .st-quote::after { content: "”"; color: var(--signal); }

        .st-roster-strip {
          display: flex; gap: 6px;
          padding: 10px 0 18px;
          border-top: 1px dashed var(--line);
        }
        .st-roster-strip i {
          width: 28px; height: 28px; border-radius: 50%;
          background: #d6cdbd;
          display: inline-flex; align-items: center; justify-content: center;
          font-family: "Inter Tight", sans-serif;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: -0.02em;
          color: var(--ink);
          transition: transform 220ms ease, box-shadow 220ms ease;
          cursor: pointer;
          font-style: normal;
        }
        .st-roster-strip i:hover { transform: translateY(-2px); box-shadow: 0 4px 10px rgba(0,0,0,0.08); }
        .st-roster-strip i.on {
          outline: 2px solid var(--ink);
          outline-offset: 1px;
          background: var(--ink);
          color: var(--bg);
        }
        .st-roster-strip i.c2 { background: #c9bca6; }
        .st-roster-strip i.c3 { background: #b8b09e; }
        .st-roster-strip i.c4 { background: #d1c2a5; }
        .st-roster-strip i.c5 { background: #c4b8a4; }
        .st-roster-strip .more {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.14em;
          color: var(--muted);
          align-self: center;
          margin-left: 6px;
        }

        /* Principles — confident grid */
        .st-princ {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0;
          padding: 56px 0 40px;
          border-bottom: 1px solid var(--line);
        }
        .st-compact .st-princ { padding: 30px 0 24px; }
        .st-princ > div {
          padding: 0 32px 0 0;
          border-right: 1px solid var(--line);
        }
        .st-princ > div:last-child { border-right: 0; padding-right: 0; padding-left: 32px; }
        .st-princ > div:nth-child(2) { padding-left: 32px; padding-right: 32px; }
        .st-princ-num {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.2em;
          color: var(--signal);
          margin-bottom: 18px;
        }
        .st-princ h3 {
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 26px;
          letter-spacing: -0.025em;
          margin: 0 0 12px;
          color: var(--ink);
          text-wrap: balance;
        }
        .st-princ h3 em {
          font-family: "Newsreader", Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }
        .st-princ p {
          font-size: 15px;
          line-height: 1.58;
          color: var(--ink-2);
          margin: 0;
          text-wrap: pretty;
        }

        /* Founder */
        .st-founder {
          display: grid;
          grid-template-columns: 220px minmax(0, min(100ch, 92vw));
          gap: 48px;
          padding: 56px 0 24px;
          justify-content: center;
          width: 100%;
        }
        .st-compact .st-founder { padding: 30px 0 18px; gap: 28px; }
        .st-founder-label {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .st-founder-label .num {
          display: block;
          font-family: "Inter Tight", sans-serif;
          font-size: 42px;
          letter-spacing: -0.03em;
          color: var(--ink);
          margin-bottom: 6px;
          font-weight: 500;
        }
        .st-founder-body {
          font-size: 18px;
          line-height: 1.62;
          color: var(--ink-2);
          max-width: min(100ch, 92vw);
          text-wrap: pretty;
        }
        .st-compact .st-founder-body { font-size: 16px; }
        .st-founder-body p { margin: 0 0 18px; }
        .st-founder-body p:last-of-type { margin-bottom: 28px; }
        .st-sign {
          display: flex; align-items: center; gap: 14px;
          padding-top: 18px;
          border-top: 1px solid var(--line);
        }
        .st-avatar {
          width: 44px; height: 44px; border-radius: 50%;
          background: linear-gradient(135deg, #c8b79c, #7a6a55);
          display: inline-flex; align-items: center; justify-content: center;
          color: #fff;
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          letter-spacing: -0.02em;
        }
        .st-sign-name {
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 16px;
          color: var(--ink);
        }
        .st-sign-role {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--muted);
          margin-top: 2px;
        }

        /* Social CTA strip */
        .st-social {
          margin-top: 56px;
          padding: 28px 32px;
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 20px;
          align-items: center;
          background: var(--ink);
          color: var(--bg);
          border-radius: 6px;
        }
        .st-compact .st-social { margin-top: 32px; padding: 20px 24px; }
        .st-social-title {
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 22px;
          letter-spacing: -0.02em;
          color: var(--bg);
        }
        .st-social-title em {
          font-family: "Newsreader", Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }
        .st-social-sub {
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10.5px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(250,248,244,0.6);
          margin-top: 4px;
        }
        .st-social-btn {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 11px 16px;
          border-radius: 4px;
          font-family: "Inter Tight", sans-serif;
          font-weight: 500;
          font-size: 14px;
          letter-spacing: -0.01em;
          text-decoration: none;
          transition: transform 160ms ease, filter 160ms ease;
        }
        .st-social-btn:hover { transform: translateY(-1px); filter: brightness(1.08); }
        .st-social-btn svg { width: 16px; height: 16px; }
        .st-social-btn.discord { background: var(--discord); color: #fff; }
        .st-social-btn.linkedin { background: var(--linkedin); color: #fff; }

        .st-foot {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid var(--line);
          display: flex; justify-content: space-between;
          font-family: "JetBrains Mono", ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
        }

        /* —— Responsive —— */
        @media (max-width: 1024px) {
          .st-hero {
            grid-template-columns: 1fr;
            gap: 40px;
            align-items: stretch;
            padding-bottom: 36px;
          }
          .st-panel { min-height: 0; }
          .st-princ {
            grid-template-columns: 1fr;
            padding: 44px 0 32px;
          }
          .st-princ > div,
          .st-princ > div:nth-child(2),
          .st-princ > div:last-child {
            padding: 22px 0;
            border-right: 0;
            border-bottom: 1px solid var(--line);
          }
          .st-princ > div:first-child { padding-top: 0; }
          .st-princ > div:last-child {
            border-bottom: 0;
            padding-bottom: 0;
          }
          .st-founder {
            grid-template-columns: 1fr;
            gap: 22px;
            padding: 44px 0 20px;
            justify-content: stretch;
            justify-items: center;
          }
          .st-founder-label { text-align: center; }
          .st-founder > div:nth-child(2) {
            max-width: min(100ch, 92vw);
            width: 100%;
          }
          .st-social {
            grid-template-columns: 1fr;
            gap: 16px;
            text-align: center;
            justify-items: center;
          }
          .st-social > div:first-child { max-width: 36ch; }
          .st-social-btn { width: 100%; max-width: 280px; justify-content: center; }
        }

        @media (max-width: 768px) {
          .st-root { padding: 28px 24px 48px; }
          .st-airy { padding: 28px 24px 48px; }
          .st-compact { padding: 22px 20px 36px; }

          .st-nav {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 14px 12px;
            align-items: center;
          }
          .st-nav > .st-wm { grid-column: 1; grid-row: 1; }
          .st-nav > .st-nav-right { grid-column: 2; grid-row: 1; justify-self: end; }
          .st-nav > .st-nav-links {
            grid-column: 1 / -1;
            grid-row: 2;
            justify-content: center;
            flex-wrap: wrap;
            gap: 14px 22px;
            padding-top: 4px;
            border-top: 1px solid var(--line);
            margin: 0 -24px;
            padding-left: 24px;
            padding-right: 24px;
            padding-bottom: 2px;
          }

          .st-status {
            flex-wrap: wrap;
            gap: 10px 18px;
            padding: 12px 0 26px;
            font-size: 9.5px;
            letter-spacing: 0.12em;
          }

          .st-deck { max-width: none; font-size: 18px; }
          .st-quote { font-size: 18px; }
          .st-princ h3 { font-size: 22px; }
        }

        @media (max-width: 520px) {
          .st-root { padding: 20px 16px 36px; }
          .st-airy { padding: 20px 16px 36px; }
          .st-compact { padding: 18px 14px 28px; }

          .st-wm-logo { height: 28px; width: auto; }

          .st-nav > .st-nav-links {
            margin: 0 -16px;
            padding-left: 16px;
            padding-right: 16px;
          }

          .st-h1 {
            font-size: clamp(38px, 11vw, 72px);
            margin-bottom: 20px;
          }
          .st-compact .st-h1 {
            font-size: clamp(34px, 9vw, 60px);
          }

          .st-signup {
            flex-direction: column;
            align-items: stretch;
            padding: 10px 10px 10px 14px;
            max-width: none;
          }
          .st-signup input { min-width: 0; }
          .st-signup button {
            width: 100%;
            justify-content: center;
            padding: 14px 16px;
          }

          .st-foot {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
        }
      `}</style>

      {/* Nav */}
      <nav className="st-nav">
        <div className="st-wm">
          <img className="st-wm-logo" src={vurtuuLogo} alt="" decoding="async" />
          Vurtuu
        </div>
        <div className="st-nav-links">
          <a href="#principles">Principles</a>
          <a href="#letter">Letter</a>
          <a href="#access">Access</a>
        </div>
        <div className="st-nav-right">
          <a href="https://discord.gg/xhvb7Q6Wzw" className="st-icon-btn discord" aria-label="Join our Discord" title="Discord" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.317 4.369A19.791 19.791 0 0 0 16.558 3c-.168.3-.36.706-.493 1.025a18.27 18.27 0 0 0-5.13 0A9.61 9.61 0 0 0 10.44 3 19.736 19.736 0 0 0 6.68 4.372C3.26 9.41 2.352 14.32 2.806 19.157A19.9 19.9 0 0 0 8.77 22.02c.48-.66.9-1.36 1.26-2.1-.69-.26-1.34-.58-1.96-.96.16-.12.32-.24.47-.37 3.86 1.8 8.03 1.8 11.85 0 .15.13.31.25.47.37-.62.38-1.28.7-1.97.96.36.74.78 1.44 1.26 2.1a19.9 19.9 0 0 0 5.97-2.86c.53-5.6-.9-10.46-3.79-14.79zM9.68 16.15c-1.18 0-2.16-1.09-2.16-2.43 0-1.35.96-2.44 2.16-2.44 1.21 0 2.18 1.1 2.16 2.44 0 1.34-.96 2.43-2.16 2.43zm5.97 0c-1.18 0-2.16-1.09-2.16-2.43 0-1.35.96-2.44 2.16-2.44 1.21 0 2.18 1.1 2.16 2.44 0 1.34-.95 2.43-2.16 2.43z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/company/vurtuu/?viewAsMember=true" className="st-icon-btn linkedin" aria-label="Follow us on LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45z" />
            </svg>
          </a>
          <a href="#access" className="st-nav-cta">Join Waitlist →</a>
        </div>
      </nav>

      <div className="st-status">
        <span><span className="dot"></span>Invite-only beta </span>
        <span>
</span>
        <span>NO PERFORMATIVE SLOP · NO ADS · NO AI SLOP</span>
      </div>

      {/* Hero */}
      <section className="st-hero" id="access">
        <div>
          <div className="st-eyebrow"><span className="chip">Vurtuu</span> A quality-first social platform</div>
          <h1 className="st-h1">
            A place for<br />
            <em>thoughtful</em> creation.
          </h1>
          <p className="st-deck">Vurtuu is a quality-first social platform for people who have something real to say. No engagement games. No AI slop. Just a small, considered space for like-minded people who enjoy quality works.



          </p>

          <form className="st-signup" onSubmit={submit}>
            <input type="email" placeholder="you@domain.com - join the waitlist" value={email}
              onChange={(e) => {setEmail(e.target.value);setStatus("idle");}}
              disabled={status === "sending"} />
            
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Joining…" : <>Join Waitlist <span className="arr">→</span></>}
            </button>
          </form>
          <div className={`st-note ${status}`}>
            {status === "idle" && "Get a notification when we go live."}
            {status === "invalid" && "That doesn't look like an email — try again."}
            {status === "sending" && "Saving your spot…"}
            {status === "success" && `Received. We'll be in touch with ${email.trim()} shortly.`}
            {status === "error" && "Something went wrong — try again in a moment."}
            {status === "config" && "Waitlist is temporarily unavailable."}
          </div>
        </div>

        {/* Community snapshot */}
        <aside className="st-panel" aria-label="Community snapshot">
          <div className="st-panel-bar">
            <span>Community · Snapshot</span>
            <span className="live"><span className="pd"></span>Live</span>
          </div>
          <div className="st-panel-body">
            <div className="st-panel-eye">— Featured this week</div>
            <div className="st-spot" key={spotIdx}>
              <span className="st-spot-avatar">{current.ini}</span>
              <div>
                <div className="st-spot-name">
                  {current.name}
                  <span className="verified" title="Human-verified creator">✓</span>
                </div>
                <div className="st-spot-craft">{current.craft}</div>
                <div className="st-spot-credit">{current.credit}</div>
              </div>
            </div>
            <p className="st-quote">{current.quote}</p>
            <div className="st-roster-strip">
              {members.map((m, i) =>
              <i key={i} className={`c${i + 1} ${i === spotIdx ? "on" : ""}`} title={m.name}>{m.ini}</i>
              )}
              <span className="more">+ 2,406 others</span>
            </div>
          </div>
        </aside>
      </section>

      {/* Principles */}
      <section className="st-princ" id="principles">
        <div>
          <div className="st-princ-num">— 01 / Intent</div>
          <h3>Built for <em>makers,</em><br />not scrollers.</h3>
          <p>Every surface is designed around the act of creating something good. Vurtuu is built for a community of like-minded people.</p>
        </div>
        <div>
          <div className="st-princ-num">— 02 / Quality</div>
          <h3>Surfaced by <em>people and the community,</em><br />not algorithms.</h3>
          <p>The platform doesn't decide what gets shown to you. The community as a whole decide what's good and what isn't.</p>
        </div>
        <div>
          <div className="st-princ-num">— 03 / Honesty</div>
          <h3>Human work, <em>verified.</em></h3>
          <p>If a machine wrote it, it's labelled and taken down. We believe the difference matters and we think you already know it does.</p>
        </div>
      </section>

      {/* Founder letter */}
      <section className="st-founder" id="letter">
        <div className="st-founder-label">
          <span className="num">§</span>
          A note from<br />the founder
        </div>
        <div>
          <div className="st-founder-body">
            <p>I started Vurtuu because I kept seeing people who had something real to say be drowned out by the current mess of social media. The engagement bait, performative act, the negativity, it's rewarded over real depth and thoughtfulness.




            </p>
            <p>Social media's algorithm didn't reward people's best thinking; it rewarded their fastest. The replies weren't authentic; they were from strangers performing for other strangers. And increasingly, social media got more and more dead.


The current format out there rewards outrage and negativity, and that in turn harms the mental health of users. We are what we consume on average. We are what we surround ourselves with. Negativity in, negativity out.
            </p>
            <p>Vurtuu is a more thoughtful space, built on the opposite premise: that thoughtful/creative work is worth more, and should not be drowned out by the AI-written work and performative, negative opposite.




            </p>
          </div>
          <div className="st-sign">
            <span className="st-avatar">PA</span>
            <div>
              <div className="st-sign-name">Philipe Ayres</div>
              <div className="st-sign-role">Founder · Vurtuu</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social CTA strip */}
      <section className="st-social">
        <div>
          <div className="st-social-title">Meet the community, <em>join</em> the beta.</div>
          <div className="st-social-sub">Join the conversation on Discord · Follow Vurtuu on LinkedIn</div>
        </div>
        <a href="https://discord.gg/xhvb7Q6Wzw" className="st-social-btn discord" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.317 4.369A19.791 19.791 0 0 0 16.558 3c-.168.3-.36.706-.493 1.025a18.27 18.27 0 0 0-5.13 0A9.61 9.61 0 0 0 10.44 3 19.736 19.736 0 0 0 6.68 4.372C3.26 9.41 2.352 14.32 2.806 19.157A19.9 19.9 0 0 0 8.77 22.02c.48-.66.9-1.36 1.26-2.1-.69-.26-1.34-.58-1.96-.96.16-.12.32-.24.47-.37 3.86 1.8 8.03 1.8 11.85 0 .15.13.31.25.47.37-.62.38-1.28.7-1.97.96.36.74.78 1.44 1.26 2.1a19.9 19.9 0 0 0 5.97-2.86c.53-5.6-.9-10.46-3.79-14.79zM9.68 16.15c-1.18 0-2.16-1.09-2.16-2.43 0-1.35.96-2.44 2.16-2.44 1.21 0 2.18 1.1 2.16 2.44 0 1.34-.96 2.43-2.16 2.43zm5.97 0c-1.18 0-2.16-1.09-2.16-2.43 0-1.35.96-2.44 2.16-2.44 1.21 0 2.18 1.1 2.16 2.44 0 1.34-.95 2.43-2.16 2.43z" />
          </svg>
          Join Discord
        </a>
        <a href="https://www.linkedin.com/company/vurtuu/?viewAsMember=true" className="st-social-btn linkedin" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45z" />
          </svg>
          Follow on LinkedIn
        </a>
      </section>

      <div className="st-foot">
        <span>© 2025 VURTUU, INC.</span>
        <span>Invite-only beta</span>
        <span>hello@vurtuu.co</span>
      </div>
    </div>);

};

export default StudioLanding;