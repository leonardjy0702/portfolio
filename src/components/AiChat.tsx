import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, ArrowRight } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { marked } from 'marked';
import { JOE_MASTER_DOSSIER } from '../data/aiKnowledge';

marked.setOptions({
  gfm: true,
  breaks: true
});

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  "How does Joe design AI prompt experiences at Lenovo?",
  "Deep-dive into the UX challenges of the Qira case study",
  "Explain Joe's methodology for enterprise design systems",
  "What was Joe's impact at Honeywell reducing onboarding to 2 weeks?",
  "What was Joe's role at Dell Technologies?",
  "Tell me about SynapseMX aviation maintenance UX",
  "Tell me about BrightDrop / GM electric vehicle logistics",
  "Is Joe open to new roles in Cary / RTP or remote?"
];

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I am Joe's UX Portfolio Assistant. I can provide detailed breakdowns of Joe's 15+ year design career, his AI-native prompt design at Lenovo, deep case studies (Qira, Honeywell AMB, Dell), research methodologies, and design systems.\n\nWhat would you like to explore?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Contextual follow-up chips: filter out questions that have already been asked
  const userQueries = messages
    .filter(m => m.role === 'user')
    .map(m => m.content.toLowerCase());

  const remainingSuggestions = SUGGESTIONS.filter(
    s => !userQueries.some(q => q.includes(s.slice(0, 16).toLowerCase()) || s.toLowerCase().includes(q.slice(0, 16)))
  );

  const displayedPills = (remainingSuggestions.length > 0 ? remainingSuggestions : SUGGESTIONS).slice(0, 3);

  useEffect(() => {
    const saved = localStorage.getItem('gemini_api_key');
    if (saved) {
      setApiKey(saved);
    }
  }, []);

  const saveApiKey = (key: string) => {
    const clean = key.trim();
    setApiKey(clean);
    if (clean) {
      localStorage.setItem('gemini_api_key', clean);
    } else {
      localStorage.removeItem('gemini_api_key');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Auto-detect if user pasted their Gemini API key directly into the chat input!
    if (text.startsWith('AIza') && text.length >= 35) {
      saveApiKey(text);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "⚡ **Google Gemini API Key connected successfully!**\n\nI have switched to **Live Gemini Mode**. I will now use real-time generative reasoning powered by Google AI with Joe's 200+ line master knowledge dossier. Ask me anything!"
        }
      ]);
      setIsLoading(false);
      return;
    }

    // If an API key is available client-side, use live Gemini!
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          systemInstruction: JOE_MASTER_DOSSIER
        });

        const chat = model.startChat({
          history: messages.slice(-6).map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          }))
        });

        const result = await chat.sendMessage(text);
        const replyText = result.response.text();

        setMessages(prev => [...prev, { role: 'assistant', content: replyText }]);
        setIsLoading(false);
        return;
      } catch (err: any) {
        console.warn("Gemini client-side API call failed, trying server/fallback:", err);
      }
    }

    // Try server-side live Gemini endpoint (e.g. Hostinger PHP endpoint)
    try {
      const res = await fetch('/api/chat.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-6)
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) {
          setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
          setIsLoading(false);
          return;
        }
      }
    } catch {
      // Server endpoint not reachable or no server key configured, continue to deep knowledge engine
    }

    // High-Fidelity Deep Knowledge Engine fallback
    setTimeout(() => {
      const detailedReply = generateDeepKnowledgeReply(text);
      setMessages(prev => [...prev, { role: 'assistant', content: detailedReply }]);
      setIsLoading(false);
    }, 450);
  };

  const generateDeepKnowledgeReply = (query: string): string => {
    const q = query.toLowerCase();

    // 1. Lenovo & AI Prompt Interaction Design
    if (q.includes('lenovo') || q.includes('prompt') || q.includes('generative')) {
      return `### AI Prompt Architecture & Generative UX at Lenovo (2025 – Present)

As Senior UX Designer in Lenovo's AI Ecosystems team, Joe spearheads the interaction architecture for multi-platform generative AI prompt systems across Windows and Android devices.

**Key Design Challenges & Solutions:**
1. **From "Black Box" to Steering:** Traditional AI interfaces suffer from opacity. Joe engineered prompt orchestration workflows that offer users predictive scaffolding—allowing users to steer, constrain, and audit generative outputs rather than simply accepting raw completions.
2. **Cognitive Load & Non-Deterministic UI:** Designing for AI requires handling variable response latencies, non-deterministic phrasing, and hallucination risks. Joe established clear feedback heuristics and progressive disclosure mechanisms to preserve user confidence.
3. **Quantitative Benchmarking:** Joe instituted systematic usability studies evaluating task completion velocity, error-correction frequency, and the Subjective Usability Scale (SUS) across diverse ThinkPad hardware form factors.
4. **Cross-Platform Tokens:** Built tokenized interface components that guarantee behavioral and visual parity between desktop, tablet, and mobile surfaces.`;
    }

    // 2. Qira Case Study
    if (q.includes('qira') || q.includes('transcription') || q.includes('pay attention')) {
      return `### Lenovo Qira "Pay Attention" — Deep UX Case Study

In the Qira project, Joe led the end-to-end design for real-time ambient AI transcription and contextual translation, which shipped at **CES 2026**.

**The Predecessor Problem:**
The prior iteration (Lenovo AI Now) presented users with an unformatted, overwhelming "wall of text" during calls, causing cognitive fatigue and raising serious privacy concerns among meeting participants.

**Core Research & UX Pivots:**
- **Privacy & System-Level Consent:** Usability testing revealed 5 of 8 participants worried other call participants wouldn't know recording was active. Joe replaced silent capture with a system-level ambient toast that broadcasts consent to all meeting parties, raising privacy confidence to **78%**.
- **Visual Disambiguation:** Users struggled to parse raw transcripts. Joe introduced distinct tokenized chips separating actionable items (badged with assignee names) from strategic decisions.
- **Contextual Idiom Notes:** Non-native English speakers missed idioms in rapid speech. Joe designed persistent inline micro-callouts that provide instant translation context without breaking meeting engagement.

**Outcomes:**
- **4.3 / 5** meeting recall satisfaction.
- **91%** task completion rate across core testing flows.
- **2.1× faster recall** compared to manual note-taking.`;
    }

    // 3. Design Systems & Tooling
    if (q.includes('design system') || q.includes('figma') || q.includes('token') || q.includes('component')) {
      return `### Design Systems & Engineering Partnership

Joe treats design systems not just as visual sticker sheets, but as **production-grade engineering contracts**.

**Key Methodologies Across Lenovo, SynapseMX & Dell:**
- **Tokenized Architecture:** Bridges Figma design variables directly into CSS Custom Properties and Tailwind tokens, establishing strict semantic naming conventions for spacing, colors, and typography.
- **Multi-Brand & Theme Governance:** Architected scalable light/dark/high-contrast color palettes adhering strictly to **WCAG 2.1 AA** color contrast standards.
- **Component Lifecycle:** Established a "hub-and-spoke" contribution model where product designers can propose new patterns while core system maintainers ensure rigorous accessibility, keyboard navigation, and responsive reflow.
- **Developer Enablement:** Delivers comprehensive zeroheight/Storybook specifications with documented states (idle, hover, active, loading, disabled, error) to eliminate guesswork during sprint cycles.`;
    }

    // 4. Honeywell & AMB (Asset Model Builder)
    if (q.includes('honeywell') || q.includes('amb') || q.includes('industrial') || q.includes('uop')) {
      return `### Honeywell International — Asset Model Builder (AMB)

At Honeywell UOP (Connected Performance Services), Joe served as Lead UX Designer transforming complex industrial refinery telemetry into cloud-native operational applications.

**The 26-Week Bottleneck:**
Onboarding a new chemical plant into Honeywell's simulation platform originally took **over 26 weeks** because process engineers had to manually format disparate Excel spreadsheets.

**Joe's UX Intervention:**
1. Conducted global user workshops to map the end-to-end telemetry lifecycle.
2. Replaced the fragmented spreadsheet workflow with an **automated cloud ingestion builder** that validates data integrity in real time.
3. Designed predictive "what-if" exploratory analytics allowing engineers to simulate operational changes before applying them to physical plant assets.

**Impact:**
- Slashed customer onboarding from **26 weeks down to 2 weeks**.
- Enabled simultaneous multi-user collaboration across international plant sites.`;
    }

    // 5. Dell & Enterprise Cloud Architecture
    if (q.includes('dell') || q.includes('cma') || q.includes('cms') || q.includes('cloud')) {
      return `### Dell Technologies — Principal Enterprise Cloud UX

At Dell (2021 – 2024), Joe led interaction design for mission-critical client infrastructure portals, including the **Client Management Agent (CMA)** and **Dell CMS**.

**Key Achievements:**
- **High-Density Monitoring:** Designed unified telemetry dashboards managing millions of enterprise devices, alerting administrators to hardware degradation and configuration drift before system failure.
- **Progressive Disclosure:** Managed extreme information density by structuring complex system diagnostics into hierarchically prioritized health cards with one-click drill-downs.
- **Enterprise Accessibility:** Enforced strict enterprise accessibility guidelines across international engineering cohorts, establishing compliant focus states and screen-reader semantics.`;
    }

    // 6. SynapseMX & Aviation Telemetry
    if (q.includes('synapse') || q.includes('aviation') || q.includes('aircraft') || q.includes('maintenance')) {
      return `### SynapseMX — Aviation Maintenance & Operational Reliability (2024 – 2025)

At SynapseMX, Joe was Senior UX Designer architecting mobile-first companion tools and web orchestration platforms for commercial aircraft line maintenance crews and fleet operators.

**Operational Challenges:**
- Aviation maintenance technicians work in high-stress, noisy tarmac environments with gloves and variable lighting.
- Fragmented paper-based work orders frequently caused clerical turnaround delays and flight departures risking maintenance cancellations.

**Joe's UX Architecture:**
1. **Ruggedized High-Contrast Mobile Ergonomics:** Designed high-contrast tablet touch interfaces with oversized tap targets, haptic feedback, and offline-first data caching for hangars with intermittent connectivity.
2. **Contextual Part Auditing:** Streamlined part tracking and FAA compliance checklists into stepped, error-tolerant inspection workflows that prevent ambiguous sign-offs.
3. **Fleet Health Dashboard:** Built real-time status boards giving maintenance control coordinators instant visual alerts for grounded aircraft (AOG) and technician dispatch bottlenecks.

**Impact:**
- Significantly reduced log turnaround times during line maintenance checks.
- Zero-downtime offline synchronization across hangar shifts.`;
    }

    // 7. BrightDrop / General Motors
    if (q.includes('brightdrop') || q.includes('gm') || q.includes('general motors') || q.includes('electric') || q.includes('ev')) {
      return `### BrightDrop / General Motors — Commercial EV Logistics UX (2020 – 2021)

At General Motors' BrightDrop commercial electric vehicle startup, Joe designed connected software ecosystems for commercial electric delivery vehicles (EV600) and motorized smart containers (EP1).

**Core Initiatives:**
- **Driver Telemetry & Route Optimization:** Designed in-cab delivery workflows reducing driver cognitive distraction while navigating multi-stop urban routes.
- **Fleet Depot Orchestration:** Created charging infrastructure management portals for depot operators, dynamically scheduling EV charging windows during off-peak energy rates.
- **Smart Container Tracking:** Developed visual status indicators and fleet auditing interfaces for smart motorized pallets transporting high-value parcel freight.

**Impact:**
- Streamlined courier delivery cycles and decreased package drop-off dwell time.
- Validated driver safety and ergonomic metrics through field research with enterprise logistics partners (including FedEx).`;
    }

    // 8. Northrop Grumman, Assurant & Comprehensive Career Background
    if (q.includes('northrop') || q.includes('assurant') || q.includes('experience') || q.includes('history')) {
      return `### Comprehensive Career Trajectory (15+ Years)

Joe's background combines an **engineering foundation** with over 15 years of user experience leadership across world-class organizations:

1. **Lenovo (2025 – Present):** Generative AI prompt UX, ambient AI design, cross-platform design tokens.
2. **SynapseMX (2024 – 2025):** Aviation maintenance platform, mobile tablet companion apps, technician error reduction.
3. **Dell Technologies (2021 – 2024):** Enterprise cloud telemetry, hardware fleet auditing, Client Management Agent.
4. **BrightDrop / General Motors (2020 – 2021):** Commercial electric vehicle logistics, real-time driver telemetry, route workflow ergonomics.
5. **Assurant (2019 – 2020):** Enterprise customer claims and protection portals, WCAG accessibility modernization.
6. **Honeywell International (2016 – 2019):** Industrial plant simulation, reducing onboarding from 26 weeks to 2 weeks.
7. **Northrop Grumman (2014 – 2016):** Mission-critical defense interfaces for the United States Air Force (USAF).
8. **Mercer University (2008 – 2014):** Institutional responsive web portals and student self-service systems.`;
    }

    // 7. Contact, Hiring, Location
    if (q.includes('contact') || q.includes('hire') || q.includes('salary') || q.includes('available') || q.includes('cary') || q.includes('email') || q.includes('phone') || q.includes('resume')) {
      return `### Connect with Joe Leonard

Joe is based in **Cary, North Carolina** and is open to Senior / Lead UX Design roles, design system leadership, and AI-native product consulting (hybrid in Raleigh-Durham/RTP or remote).

- **Email:** [joseph.leonard@outlook.com](mailto:joseph.leonard@outlook.com)
- **Phone:** (+1) 404-436-5090
- **Resume:** [Download Current PDF](/Resume%20-%20Joseph%20Leonard%20-%20Current.pdf)
- **LinkedIn:** [Connect on LinkedIn](https://linkedin.com)

Feel free to reach out directly to schedule an introductory call or portfolio review!`;
    }

    // Default Elaborate Response
    return `### Executive Overview: Joseph (Joe) Leonard

Joe is a **Senior User Experience Designer** based in Cary, NC with over 15 years of experience architecting complex enterprise cloud platforms, generative AI interfaces, and cross-platform design systems.

**Key Pillars of His Practice:**
- **AI-Native Interaction Design:** Leading generative prompt applications at Lenovo, balancing automation with user agency and cognitive clarity.
- **Enterprise Complexity:** Proven track record transforming dense workflows into intuitive systems at Dell, Honeywell (reducing 26-week onboarding to 2 weeks), and General Motors.
- **System Architecture:** Deep understanding of software constraints rooted in an engineering education, bridging design with production engineering.

*Tip: Feel free to ask about his **Lenovo AI prompt design**, the **Qira case study**, his **Honeywell onboarding reduction**, or his **enterprise design system architecture**.*`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-medium rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-cyan-400/40"
          aria-label="Open AI Assistant"
        >
          <Sparkles className="w-5 h-5 animate-pulse text-cyan-200" />
          <span className="text-sm tracking-wide font-semibold">Ask Joe's AI</span>
          {apiKey && <span className="w-2 h-2 rounded-full bg-emerald-300"></span>}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[94vw] sm:w-[480px] h-[640px] max-h-[88vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="px-5 py-4 bg-slate-800/95 border-b border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-teal-500 flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  Joe's UX Portfolio Assistant
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800/60 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">Senior UX Design • AI Systems • Enterprise Cloud</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-cyan-900/50 border border-cyan-700/50 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                  </div>
                )}
                {msg.role === 'user' ? (
                  <div className="max-w-[86%] px-4 py-3 rounded-2xl text-[13px] leading-relaxed shadow-sm bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-tr-none font-medium whitespace-pre-wrap">
                    {msg.content}
                  </div>
                ) : (
                  <div
                    className="max-w-[86%] px-4 py-3 rounded-2xl text-[13px] leading-relaxed shadow-sm bg-slate-800/90 text-slate-200 border border-slate-700/60 rounded-tl-none chat-markdown"
                    dangerouslySetInnerHTML={{ __html: marked.parse(msg.content) as string }}
                  />
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 items-center text-slate-400 text-xs pl-10">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
                </div>
                <span>Analyzing portfolio dossier...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips - Reappears after every turn with fresh suggestions */}
          {!isLoading && displayedPills.length > 0 && (
            <div className="px-3.5 py-2.5 bg-slate-900/95 border-t border-slate-800/80 flex flex-wrap gap-1.5 transition-all">
              {displayedPills.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="text-[11px] text-cyan-300 bg-cyan-950/50 hover:bg-cyan-900/70 border border-cyan-800/60 hover:border-cyan-500 rounded-full px-3 py-1 text-left transition-all duration-150 flex items-center gap-1.5 active:scale-95 shadow-sm"
                >
                  <span>{prompt}</span>
                  <ArrowRight className="w-2.5 h-2.5 shrink-0 text-cyan-400" />
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask an in-depth question about Joe's UX career..."
              className="flex-1 bg-slate-800 text-slate-100 placeholder-slate-400 text-xs px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-cyan-500 transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 disabled:hover:bg-cyan-600 text-white rounded-xl transition-all shadow-md shadow-cyan-600/20"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
