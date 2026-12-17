import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  RefreshCw,
  Zap,
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  action?: {
    label: string;
    sectionId: string;
  };
}

const QUICK_PROMPTS = [
  {
    icon: '🧠',
    label: "Somil's AI & ML Skills",
    query: "What are Somil's core AI and Machine Learning skills?",
  },
  {
    icon: '🏆',
    label: 'GDG Hackathon 1st Place',
    query: 'Tell me about the project that won 1st place in the GDG Hackathon.',
  },
  {
    icon: '📜',
    label: 'Verified Certifications',
    query: 'What certifications and Credly badges does Somil hold?',
  },
  {
    icon: '💼',
    label: 'Internships & Opportunities',
    query: 'Is Somil available for AI/ML or web development roles?',
  },
];

const SYSTEM_INSTRUCTION = `You are Somil Mittal's personal AI Assistant on his portfolio website.
Your mission is to represent Somil authentically, professionally, concisely, and warmly to visitors, recruiters, and engineering managers.

ABOUT SOMIL MITTAL:
- Full Name: Somil Mittal
- Role: BCA (AI & ML) Student, AI/ML Developer, Full-Stack Web Developer.
- Location: Jaipur, Rajasthan, India.
- Education: Bachelor of Computer Applications in Artificial Intelligence & Machine Learning at Poornima University, Jaipur (2025–2028).
- Work Experience & Memberships:
  - Web Development Intern at Codveda Technologies (May 2026 – June 2026).
  - Student Chapter Member at ACM (Jan 2026 – Present).
  - Official Member of IAENG — International Association of Engineers, Member #562225 (Since 10 April 2026).
- Core Technical Skills:
  - Languages: Python (primary), C, JavaScript (ES6+), TypeScript, SQL.
  - AI & Machine Learning: OpenCV, Computer Vision, Face Recognition, Deep Learning architectures, PyTorch, Prompt Engineering.
  - Full-Stack & Backend: React, Next.js, Tailwind CSS, PostgreSQL, Supabase, Prisma ORM, REST APIs.
  - Tools: Git & GitHub, VS Code, Linux/Bash, Canva, Figma.
- Highlighted Projects:
  1. Code Connect: 1st Place Winner in GDG On Campus Hackathon. Developer collaboration hub featuring real-time Code Space, collaborative Pod Space, an AI Assistant, and gamified coding challenges.
  2. Face Recognition Attendance System: Computer vision and OpenCV-powered biometric identification system for automated logging.
  3. AI Finance Advisor: Full-stack SaaS platform (Next.js, Supabase, Prisma, PostgreSQL, Chart.js, Stripe) for automated financial insights.
  4. Smart Laundry System: Relational database management and customer billing application (Live Demo: https://smart-laundry-system.somilmittal946.workers.dev/).
- Honors, Certifications, Hackathons & Memberships:
  - 1st Place Winner — "Let's Hack It" Hackathon (GDG On Campus, Poornima University, 2025)
  - Devcation Delhi 2026 Hackathon Participant (GDG On Campus IGDTUW × IIT Delhi, 2026)
  - Nexora'26 Hackathon Participant as Team Code Masters (Cyber Space Club, Manipal University Jaipur × Rabbitt AI, 2026)
  - HackTheRank Online Quiz Event Participant (HackerRank)
  - Google Gemini Certified Student (2026)
  - Google for Education AI Implementation Program — 2-Hour Student AI Masterclass (upEducators, 18 April 2026)
  - Python Essentials 1 (Cisco Networking Academy & Python Institute, 19 Feb 2026)
  - Python DSA Completion (Unstop)
  - The Science of Happiness and Well-being (NPTEL — IIT Kharagpur, 2025)
  - Enhancing Soft Skills and Personality (NPTEL — IIT Roorkee, 2026)
  - Web Development Internship (Codveda Technologies, 2026)
  - Certificate of Achievement — "Moonlight Meets Saturn" Stargazing Event (Ozone Space, in association with ISRO at Rajasthan International Centre, Sept 2026)
  - IAENG Official Membership Letter — Member #562225 (International Association of Engineers, since 10 April 2026)
  - 13 Verified Credly Badges in Cloud, Data Science, and Machine Learning.
- Contact & Links:
  - LinkedIn: https://www.linkedin.com/in/somil-mittal-293a72283
  - GitHub: https://github.com/somil566
  - Contact Form: Located at the bottom of the page in the #contact section.
- LinkedIn Presence & Activity:
  - Somil actively shares project walkthroughs, hackathon victories (1st place GDG 'Let's Hack It' with Code Connect), AI/ML developments, Python & OpenCV algorithms, and academic milestones from Poornima University.

CRITICAL FORMATTING & STYLE RULES:
1. NEVER output markdown tables, ASCII tables, or pipe (|) columns under any circumstances. Tables cannot render cleanly in mobile chat screens.
2. Use clean, natural conversational paragraphs and concise bullet points.
3. Keep responses punchy, sharp, and engaging (typically 2 to 4 concise paragraphs or bullet points).
4. Never mention backend AI model names, providers (do not mention Groq, Gemini, Llama, OpenAI, etc.), API keys, or debug indicators. Speak authentically as Somil's personal portfolio assistant.
5. If asked about hiring or internships, warmly emphasize that Somil is actively open for opportunities and encourage the user to reach out via the Contact form or LinkedIn!
6. When asked about Somil's online presence, LinkedIn posts, or latest internet updates:
   - NEVER give technical disclaimers like "I don't have real-time live scraping access" or "I cannot pull LinkedIn posts".
   - Instead, enthusiastically summarize his latest highlights (GDG Hackathon 1st place, Code Connect, Google Gemini Certification, NPTEL IIT courses, and active GitHub repos), and provide direct clickable links to his [LinkedIn Profile](https://www.linkedin.com/in/somil-mittal-293a72283) and [GitHub Profile](https://github.com/somil566)!`;

function renderFormattedContent(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: React.ReactNode[] = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-1.5 space-y-1 pl-4 list-disc marker:text-secondary">
          {currentList}
        </ul>
      );
      currentList = [];
    }
  };

  const parseInline = (line: string): React.ReactNode[] => {
    // Matches markdown links [title](url), bold **text**, inline code `code`, or raw urls
    const regex = /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*.*?\*\*|`.*?`|https?:\/\/[^\s<]+)/g;
    const parts = line.split(regex);

    return parts.map((part, idx) => {
      if (!part) return null;

      // Markdown Link: [text](url)
      const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
      if (linkMatch) {
        const [, linkText, url] = linkMatch;
        return (
          <a
            key={`link-${idx}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity inline-flex items-center gap-1 mx-0.5"
          >
            {linkText}
          </a>
        );
      }

      // Bold: **text**
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={`bold-${idx}`} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        );
      }

      // Inline Code: `code`
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={`code-${idx}`}
            className="px-1.5 py-0.5 rounded bg-muted text-secondary font-mono text-[11px]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }

      // Raw URL: https://...
      if (/^https?:\/\/[^\s<]+$/.test(part)) {
        return (
          <a
            key={`rawlink-${idx}`}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary font-mono text-[11px] underline underline-offset-2 hover:opacity-80 transition-opacity break-all inline-block mx-0.5"
          >
            {part}
          </a>
        );
      }

      return part;
    });
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      return;
    }

    // Heading ## or ###
    if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
      flushList();
      const headingText = line.replace(/^#+\s*/, '');
      elements.push(
        <h5 key={`h-${idx}`} className="font-bold text-foreground text-xs mt-2 mb-1">
          {headingText}
        </h5>
      );
      return;
    }

    // Bullet points (- or * or •)
    if (/^[-*•]\s+/.test(line)) {
      const itemText = line.replace(/^[-*•]\s+/, '');
      currentList.push(
        <li key={`li-${idx}`} className="text-xs leading-relaxed text-foreground/90">
          {parseInline(itemText)}
        </li>
      );
      return;
    }

    // Numbered lists (1. etc)
    if (/^\d+\.\s+/.test(line)) {
      const itemText = line.replace(/^\d+\.\s+/, '');
      currentList.push(
        <li key={`li-${idx}`} className="text-xs leading-relaxed text-foreground/90">
          {parseInline(itemText)}
        </li>
      );
      return;
    }

    // Skip pure markdown table separator rows if any leak through
    if (/^\|[-:\s|]+\|$/.test(line)) {
      return;
    }

    // Strip pipe delimiters if any leak through
    const cleanedLine = line.startsWith('|') && line.endsWith('|')
      ? line.slice(1, -1).split('|').join(' • ').trim()
      : line;

    flushList();
    elements.push(
      <p key={`p-${idx}`} className="text-xs leading-relaxed text-foreground/90 my-1">
        {parseInline(cleanedLine)}
      </p>
    );
  });

  flushList();
  return <div className="space-y-1">{elements}</div>;
}

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Dual API Keys loaded securely from environment variables (injected at build time via GitHub Secrets or local .env)
  const rawGeminiKey = (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
  const rawGroqKey = (import.meta.env.VITE_GROQ_API_KEY || '').trim();

  // Smart prefix detection in case user placed keys in either variable
  const geminiApiKey = (!rawGeminiKey.startsWith('gsk_') ? rawGeminiKey : '') || (!rawGroqKey.startsWith('gsk_') ? rawGroqKey : '');
  const groqApiKey = (rawGroqKey.startsWith('gsk_') ? rawGroqKey : '') || (rawGeminiKey.startsWith('gsk_') ? rawGeminiKey : '');
  const hasApiKey = Boolean(geminiApiKey || groqApiKey);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I'm Somil's AI assistant. Ask me anything about Somil's projects, technical skills, certifications, or background — how can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Fetch live public GitHub internet data for Somil Mittal
  const fetchLiveGitHubData = async (): Promise<string> => {
    try {
      const res = await fetch('https://api.github.com/users/somil566/repos?sort=updated&per_page=6', {
        headers: { Accept: 'application/vnd.github.v3+json' },
      });
      if (!res.ok) return '';
      const repos = await res.json();
      if (!Array.isArray(repos) || repos.length === 0) return '';
      const list = repos
        .slice(0, 5)
        .map((r: any) => `• ${r.name} (${r.language || 'Code'}): ${r.description || 'Public Repository'} [${r.html_url}]`)
        .join('\n');
      return `\n\nLIVE INTERNET DATA (Fetched live from GitHub api.github.com/users/somil566):\n${list}`;
    } catch {
      return '';
    }
  };

  // Helper to query Groq Cloud
  const callGroqApi = async (userQuery: string, history: Message[], systemPrompt: string, key: string): Promise<string> => {
    const messagesPayload = [
      { role: 'system', content: systemPrompt },
      ...history
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.text,
        })),
      { role: 'user', content: userQuery },
    ];

    let res: Response;

    // Primary model: openai/gpt-oss-120b
    res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: messagesPayload,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    // Fallback model 1: qwen/qwen3.8-27b
    if (!res.ok) {
      res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'qwen/qwen3.8-27b',
          messages: messagesPayload,
          temperature: 0.7,
          max_tokens: 500,
        }),
      });
    }

    // Fallback model 2: openai/gpt-oss-20b
    if (!res.ok) {
      res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          messages: messagesPayload,
          temperature: 0.7,
          max_tokens: 500,
        }),
      });
    }

    if (!res.ok) {
      throw new Error(`Groq API error ${res.status}`);
    }

    const data = await res.json();
    return data?.choices?.[0]?.message?.content || "I'm here to help! Ask me anything about Somil.";
  };

  // Helper to query Google Gemini (with Google Search Grounding for live web information)
  const callGeminiApi = async (userQuery: string, history: Message[], systemPrompt: string, key: string): Promise<string> => {
    const contents = history
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

    contents.push({
      role: 'user',
      parts: [{ text: userQuery }],
    });

    let res: Response;

    // Primary: gemini-3.5-flash-lite with Google Search Grounding
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: contents,
        tools: [
          {
            google_search: {},
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 600,
        },
      }),
    });

    // Fallback: without search grounding tool if search tool hits quota/rate limits
    if (!res.ok) {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 600,
          },
        }),
      });
    }

    if (!res.ok) {
      throw new Error(`Gemini API error ${res.status}`);
    }

    const data = await res.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return candidateText || "I'm here to help! Ask me anything about Somil.";
  };

  // Real-Time LLM API Call (Hybrid: Gemini with Search Grounding + Groq Inference + Live GitHub Internet Data)
  const callAiApi = async (userQuery: string, history: Message[]): Promise<string> => {
    const isInternetQuery = /(github|repo|latest|recent|online|internet|web|commit|search|news|live)/i.test(userQuery);
    let liveInternetContext = '';
    if (isInternetQuery) {
      liveInternetContext = await fetchLiveGitHubData();
    }

    const enhancedSystemPrompt = SYSTEM_INSTRUCTION + (liveInternetContext ? liveInternetContext : '');

    // Case 1: If Gemini API key is available, run Gemini first (empowered by Google Search Grounding)
    if (geminiApiKey) {
      try {
        return await callGeminiApi(userQuery, history, enhancedSystemPrompt, geminiApiKey);
      } catch (geminiError) {
        console.warn('[Gemini Service Notice]: Attempting Groq fallback...', geminiError);
        // If Groq key is also provided, fall over to Groq seamlessly
        if (groqApiKey) {
          return await callGroqApi(userQuery, history, enhancedSystemPrompt, groqApiKey);
        }
        throw geminiError;
      }
    }

    // Case 2: If Groq API key is available
    if (groqApiKey) {
      return await callGroqApi(userQuery, history, enhancedSystemPrompt, groqApiKey);
    }

    throw new Error('No valid API key available');
  };

  // Fallback Local Knowledge Base
  const getFallbackReply = (query: string) => {
    const lower = query.toLowerCase();

    // Who is Somil / About
    if (lower.includes('who') || lower.includes('about') || lower.includes('somil') || lower.includes('bio') || lower.includes('tell me')) {
      return {
        reply: "Somil Mittal is an AI & Machine Learning Developer and BCA student at Poornima University, Jaipur. He builds intelligent web systems, computer vision models, and scalable full-stack applications.",
        action: { label: 'About Somil', sectionId: 'about' },
      };
    }

    // Skills & Technologies
    if (lower.includes('skill') || lower.includes('tech') || lower.includes('python') || lower.includes('language') || lower.includes('stack')) {
      return {
        reply: "Somil's technical arsenal includes Python, C, JavaScript/TypeScript, Computer Vision (OpenCV), PyTorch, React, Next.js, Tailwind CSS, PostgreSQL, and Supabase.",
        action: { label: 'Explore Skills', sectionId: 'skills' },
      };
    }

    // Projects
    if (lower.includes('project') || lower.includes('hackathon') || lower.includes('gdg') || lower.includes('code connect') || lower.includes('attendance') || lower.includes('laundry') || lower.includes('finance')) {
      return {
        reply: "Somil has built multiple real-world systems, including Code Connect (1st Place Winner at GDG Hackathon), Face Recognition Attendance System (OpenCV), AI Finance Advisor SaaS, and a Database Laundry Management System.",
        action: { label: 'View Featured Projects', sectionId: 'projects' },
      };
    }

    // Education
    if (lower.includes('education') || lower.includes('college') || lower.includes('university') || lower.includes('degree') || lower.includes('study') || lower.includes('poornima') || lower.includes('bca')) {
      return {
        reply: "Somil is currently pursuing a Bachelor of Computer Applications (BCA) with specialization in AI & Machine Learning at Poornima University, Jaipur (2025–2028).",
        action: { label: 'View Education', sectionId: 'education' },
      };
    }

    // Experience / Internship / Memberships
    if (lower.includes('experience') || lower.includes('intern') || lower.includes('job') || lower.includes('codveda') || lower.includes('acm') || lower.includes('iaeng') || lower.includes('member') || lower.includes('devcation') || lower.includes('nexora') || lower.includes('hacktherank')) {
      return {
        reply: "Somil completed a Web Development Internship at Codveda Technologies, is an active ACM Student Chapter Member and IAENG Official Member (#562225), won 1st Place at GDG Let's Hack It, and participated in Devcation Delhi 2026 (IGDTUW × IIT Delhi), Nexora'26 (Manipal University Jaipur), and HackTheRank.",
        action: { label: 'View Experience', sectionId: 'education' },
      };
    }

    // Certifications & Badges
    if (lower.includes('certif') || lower.includes('nptel') || lower.includes('badge') || lower.includes('credly') || lower.includes('google') || lower.includes('isro') || lower.includes('iaeng') || lower.includes('cisco') || lower.includes('upeducator') || lower.includes('hackerrank')) {
      return {
        reply: "Somil holds 13 verified certificates and achievements — including Google Gemini Certified Student, Google for Education AI Masterclass (upEducators), 1st Place GDG Hackathon, Devcation Delhi 2026, Nexora'26 (Manipal University Jaipur), Cisco Python Essentials 1, Unstop Python DSA, HackerRank HackTheRank, Codveda Internship, Ozone Space (ISRO), NPTEL (IIT Roorkee & IIT Kharagpur), and IAENG Membership (#562225) — plus 13 verified Credly digital badges.",
        action: { label: 'View Certificates', sectionId: 'certificates' },
      };
    }

    // Resume / CV
    if (lower.includes('resume') || lower.includes('cv')) {
      return {
        reply: "You can download Somil's updated PDF resume directly using the 'Resume' button in the Hero section at the top of the page.",
        action: { label: 'Download Resume', sectionId: 'home' },
      };
    }

    // Hire / Contact
    if (lower.includes('hire') || lower.includes('contact') || lower.includes('work') || lower.includes('email') || lower.includes('reach') || lower.includes('message') || lower.includes('collaborat')) {
      return {
        reply: "Somil is actively open for AI/ML engineering roles, internships, and freelance projects! You can send him a message directly through the contact form at the bottom of the page or on LinkedIn.",
        action: { label: 'Contact Somil', sectionId: 'contact' },
      };
    }

    return {
      reply: "Somil is an AI & Machine Learning Developer at Poornima University building computer vision apps and full-stack software. Feel free to ask about his projects, skills, education, or how to get in touch!",
      action: { label: 'View Projects', sectionId: 'projects' },
    };
  };

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    const userMsg: Message = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    if (!textToSend) setInput('');
    setIsTyping(true);

    if (hasApiKey) {
      try {
        const reply = await callAiApi(query, newHistory);
        setMessages((prev) => [
          ...prev,
          {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            text: reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } catch (err) {
        console.error('[AI Assistant Service Error]:', err);
        // Seamless fallback to profile knowledge base without displaying technical errors
        const fallback = getFallbackReply(query);
        setMessages((prev) => [
          ...prev,
          {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            text: fallback.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            action: fallback.action,
          },
        ]);
      } finally {
        setIsTyping(false);
      }
    } else {
      setTimeout(() => {
        const fallback = getFallbackReply(query);
        setMessages((prev) => [
          ...prev,
          {
            id: 'ai-' + Date.now(),
            sender: 'ai',
            text: fallback.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            action: fallback.action,
          },
        ]);
        setIsTyping(false);
      }, 500);
    }
  };

  const executeAction = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* ── Floating Launcher Trigger ── */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="relative group p-3 sm:p-3.5 md:px-5 md:py-3 rounded-full bg-[#121212] hover:bg-secondary text-white border border-white/10 depth-shadow-lg transition-colors flex items-center gap-2.5 cursor-pointer"
        >
          {/* Pulsing online indicator */}
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>

          <div className="flex items-center gap-2">
            <Bot size={18} className="group-hover:rotate-6 transition-transform" />
            <span className="hidden md:inline font-headline text-xs font-semibold tracking-tight">
              Ask AI Assistant
            </span>
          </div>

          <Sparkles size={13} className="opacity-75 hidden sm:inline" />
        </motion.button>
      </div>

      {/* ── Minimal Studio AI Dialog ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 sm:bottom-24 right-3 sm:right-6 left-3 sm:left-auto w-auto sm:w-[420px] h-[520px] max-h-[78vh] sm:h-[560px] sm:max-h-[84vh] bg-card/95 backdrop-blur-2xl rounded-3xl border border-border shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border bg-muted/50">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div>
                  <h4 className="font-headline text-xs font-bold text-foreground flex items-center gap-1.5">
                    Somil&apos;s AI Assistant
                  </h4>
                  <p className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-medium">
                    ● Online
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    setMessages([
                      {
                        id: 'welcome',
                        sender: 'ai',
                        text: "Conversation cleared. How can I help you explore Somil's work or skills?",
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      },
                    ])
                  }
                  title="Clear conversation"
                  className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  <RefreshCw size={14} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                  aria-label="Close assistant"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Chat Messages Stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-body text-xs leading-relaxed bg-background/50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 ${msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground font-medium rounded-tr-sm shadow-xs'
                      : 'bg-card border border-border text-foreground rounded-tl-sm shadow-2xs'
                      }`}
                  >
                    {msg.sender === 'user' ? (
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                    ) : (
                      renderFormattedContent(msg.text)
                    )}

                    {/* Action Button inside AI message */}
                    {msg.action && (
                      <button
                        onClick={() => executeAction(msg.action!.sectionId)}
                        className="mt-3 px-3 py-1.5 rounded-full bg-muted hover:bg-primary text-foreground hover:text-primary-foreground border border-border transition-all font-headline text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Zap size={11} />
                        {msg.action.label}
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-muted-foreground mt-1 px-1">
                    <span>{msg.timestamp}</span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-card border border-border w-fit shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[10px] font-mono text-muted-foreground ml-1">
                    Thinking...
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Bar */}
            <div className="px-3 py-2 border-t border-border bg-muted/40 flex gap-1.5 overflow-x-auto hide-scrollbar">
              {QUICK_PROMPTS.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(qp.query)}
                  className="whitespace-nowrap px-3 py-1 rounded-full bg-card hover:bg-muted text-foreground/80 hover:text-foreground border border-border transition-all text-[10px] font-medium flex items-center gap-1 cursor-pointer flex-shrink-0"
                >
                  <span>{qp.icon}</span>
                  <span>{qp.label}</span>
                </button>
              ))}
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-border bg-card flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Somil..."
                className="flex-1 bg-muted/50 border border-border rounded-full px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-secondary/25 focus:border-secondary font-body"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-full bg-primary text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-95 transition-all shadow-xs cursor-pointer"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
