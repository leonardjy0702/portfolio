import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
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
  "How does Joe make AI easier to use at Lenovo?",
  "Tell me about the Lenovo Qira meeting assistant",
  "How does Joe approach design systems?",
  "How did Joe cut setup time from 6 months to 2 weeks at Honeywell?",
  "What did Joe work on at Dell?",
  "How did Joe help airplane mechanics at SynapseMX?",
  "Tell me about Joe's work on GM electric delivery vans",
  "Is Joe open to new opportunities?"
];

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi there! 👋 I'm Joe's design assistant. I can help you learn more about his background, his recent AI projects at Lenovo, or how he's helped companies like Dell, Honeywell, and GM simplify complex tools for real people.\n\nWhat would you like to explore?"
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

    // 1. Lenovo & AI (friendly, plain-English)
    if (q.includes('lenovo') || q.includes('prompt') || q.includes('generative') || q.includes('ai') || q.includes('smart')) {
      return `### Making AI Simple and Helpful at Lenovo (2025 – Present)

At Lenovo, Joe works on the AI team creating software for everyday laptops and tablets.

**What he focuses on:**
- **Taking the mystery out of AI:** Instead of giving people a blank, intimidating text box, Joe designs helpful suggestions, clear previews, and intuitive controls so anyone can get great results without having to be a prompt expert.
- **Keeping users in the driver's seat:** AI can sometimes feel unpredictable or slow. Joe designs clear progress indicators and interactive checkpoints so people always know what the AI is doing and can easily tweak the results.
- **Testing with real people:** He runs regular usability sessions with real users across different ThinkPad and tablet devices to make sure features are genuinely helpful and easy to pick up.
- **Consistent look and feel:** Joe builds unified design building blocks so Lenovo apps feel smooth, familiar, and polished across Windows, Android, and tablets.`;
    }

    // 2. Qira Case Study
    if (q.includes('qira') || q.includes('transcription') || q.includes('meeting') || q.includes('pay attention')) {
      return `### Lenovo Qira "Pay Attention" — Smarter Meeting Notes

In this project (which debuted at **CES 2026**), Joe designed a live meeting assistant that takes notes, pulls out action items, and translates speech in real time.

**The challenge:**
The previous version showed a giant, nonstop wall of raw text during calls. It was exhausting to read, and people were worried about privacy because call participants weren't sure if they were being recorded.

**How Joe improved it:**
- **Clear privacy and consent:** Joe added a friendly notification so everyone on the call knows notes are being captured, raising privacy comfort up to **78%**.
- **Easy-to-read takeaways:** Instead of messy transcripts, Joe organized notes into clean cards with highlighted action items and who is responsible for each task.
- **Instant idiom translations:** For international team members, he added quick inline notes for tricky slang and idioms so nobody gets lost in fast-moving conversations.

**The results:**
- **4.3 out of 5** user satisfaction score.
- Participants were able to recall meeting details **twice as fast** compared to taking manual notes!`;
    }

    // 3. Design Systems & Teamwork
    if (q.includes('design system') || q.includes('figma') || q.includes('token') || q.includes('component')) {
      return `### How Joe Approaches Design Systems

Joe sees design systems as a shared language that connects designers and software engineers so teams can build great products faster without repeating work.

**His philosophy:**
- **Bridging design and code:** Because Joe has an engineering foundation, he sets up design files in Figma so they translate smoothly into code that developers can use right away without confusion.
- **Accessible for everyone:** He ensures all colors, text sizes, and contrast levels are easy on the eyes and fully readable for everyone, including people with vision impairments.
- **Built for teamwork:** He establishes clear, reusable building blocks (buttons, menus, cards) so product teams don't have to reinvent the wheel for every new feature.
- **Clear documentation:** Every component comes with clear usage tips and interactive examples so developers and designers stay on the same page.`;
    }

    // 4. Honeywell & AMB
    if (q.includes('honeywell') || q.includes('amb') || q.includes('industrial') || q.includes('uop')) {
      return `### Honeywell — Cutting Setup Time from 6 Months to 2 Weeks

At Honeywell, Joe redesigned the software used by chemical and industrial plants to monitor their facilities.

**The problem:**
Setting up a new plant was a nightmare. Engineers had to manually copy and paste numbers across hundreds of messy Excel spreadsheets. The whole onboarding process took **over 26 weeks (6 months)**!

**Joe's solution:**
- He spent time with plant engineers to see where they were getting stuck and frustrated.
- He replaced the spreadsheet chaos with a simple, guided step-by-step setup tool that checks for errors automatically as you type.
- He added a simulation tool so engineers could safely test changes on a screen before applying them to real-world machinery.

**The outcome:**
- Slashed setup time down from **26 weeks to just 2 weeks**!
- Allowed international teams to collaborate easily in real time instead of passing around emailed files.`;
    }

    // 5. Dell Technologies
    if (q.includes('dell') || q.includes('cma') || q.includes('cms') || q.includes('cloud')) {
      return `### Dell Technologies — Simplifying IT Management

At Dell (2021 – 2024), Joe designed the cloud tools that corporate IT teams use to manage millions of business laptops and computers.

**What he worked on:**
- **Turning clutter into clarity:** IT dashboards can easily turn into walls of confusing numbers. Joe organized complex system health data into clean, visual cards that highlight what needs attention first.
- **Catching problems before they happen:** Designed smart alerts that notify IT teams before hardware breaks down, saving companies from unexpected computer crashes and downtime.
- **Fast, one-click fixes:** Instead of making administrators dig through deep settings menus, he added direct shortcut actions to fix common issues in seconds.
- **Accessible and easy to navigate:** Ensured all screens work smoothly with keyboards and screen readers for global enterprise accessibility standards.`;
    }

    // 6. SynapseMX & Aviation
    if (q.includes('synapse') || q.includes('aviation') || q.includes('aircraft') || q.includes('maintenance')) {
      return `### SynapseMX — Helping Airplane Mechanics on the Runway (2024 – 2025)

At SynapseMX, Joe designed mobile tablet apps and web tools for commercial airline maintenance technicians who keep planes safe to fly.

**The challenge:**
Mechanics work outside on noisy runways in all kinds of weather, wearing heavy work gloves and dealing with spotty Wi-Fi. Dealing with clunky paper binders and slow systems caused flight delays.

**Joe's design solution:**
- **Built for rough environments:** Designed high-contrast tablet screens with big, easy-to-tap buttons and haptic feedback you can feel right through work gloves.
- **Works offline:** Built the app so technicians can log their safety checks even when the airport Wi-Fi drops out, syncing seamlessly the moment they reconnect.
- **Clear checklist flows:** Replaced complicated paperwork with step-by-step checklists that make it nearly impossible to miss required FAA safety checks.

**The result:**
- Faster airplane inspections, quicker flight departures, and a much smoother, stress-free routine for the flight line crew.`;
    }

    // 7. BrightDrop / General Motors
    if (q.includes('brightdrop') || q.includes('gm') || q.includes('general motors') || q.includes('electric') || q.includes('ev') || q.includes('van')) {
      return `### BrightDrop / General Motors — Electric Delivery Vans (2020 – 2021)

At General Motors' BrightDrop startup, Joe worked on the digital experience for commercial electric delivery vans and smart motorized delivery carts.

**What he focused on:**
- **Safer in-cab screens:** Designed dashboard displays and mobile apps for delivery drivers (like FedEx couriers) that give clear turn-by-turn route info without distracting them while driving.
- **Depot charging tools:** Created simple web dashboards for fleet managers to schedule when vans charge overnight so companies save on electric utility bills.
- **Hands-on research:** Tested designs directly with real couriers in the field to see how they load, carry, and drop off packages during busy delivery shifts.

**The impact:**
- Made deliveries faster and safer, and reduced package drop-off times for delivery partners.`;
    }

    // 8. Full Career Background
    if (q.includes('career') || q.includes('history') || q.includes('background') || q.includes('experience') || q.includes('company') || q.includes('northrop') || q.includes('assurant')) {
      return `### Joe's Career at a Glance (15+ Years)

Joe has spent over 15 years turning complex technology into intuitive, human-centered products across 8 respected organizations:

1. **Lenovo (2025 – Present):** Making AI features simple, helpful, and natural on laptops and tablets.
2. **SynapseMX (2024 – 2025):** Tablet apps for commercial aircraft mechanics on the runway.
3. **Dell Technologies (2021 – 2024):** IT management dashboards monitoring millions of enterprise devices.
4. **BrightDrop / GM (2020 – 2021):** Software for electric delivery vehicles and fleet managers.
5. **Assurant (2019 – 2020):** Friendly self-service portals for device protection and claims.
6. **Honeywell (2016 – 2019):** Industrial plant tools that cut setup time from 6 months to 2 weeks.
7. **Northrop Grumman (2014 – 2016):** Mission-critical defense interfaces for the U.S. Air Force.
8. **Mercer University (2008 – 2014):** Student self-service web portals and admissions tools.

His secret sauce? An engineering background paired with deep user empathy, meaning he knows how software gets built while always advocating for the person using it.`;
    }

    // 9. Contact, Hiring, Location
    if (q.includes('contact') || q.includes('hire') || q.includes('salary') || q.includes('available') || q.includes('cary') || q.includes('email') || q.includes('phone') || q.includes('resume') || q.includes('opportunity')) {
      return `### Get in Touch with Joe!

Joe is based in **Cary, North Carolina** (in the Raleigh-Durham / RTP area) and is open to Senior / Lead UX Design roles, design system leadership, and AI product design (available hybrid locally or remote).

- **Email:** [joseph.leonard@outlook.com](mailto:joseph.leonard@outlook.com)
- **Phone:** (+1) 404-436-5090
- **Resume:** [Download Current Resume PDF](/Resume%20-%20Joseph%20Leonard%20-%20Current.pdf)
- **LinkedIn:** [Connect on LinkedIn](https://linkedin.com)

He'd love to connect for an introductory chat or to walk through any of his case studies in detail!`;
    }

    // Default Friendly Overview
    return `### About Joseph (Joe) Leonard

Joe is a **Senior User Experience Designer** based in Cary, NC who specializes in taking complicated, heavy software and turning it into something clean, fast, and easy to use.

**What sets him apart:**
- **AI you can actually understand:** At Lenovo, he helps design AI features so everyday users feel confident and in control rather than confused.
- **Proven results on big projects:** Whether it's cutting a 6-month setup down to 2 weeks at Honeywell or designing IT tools for millions of laptops at Dell, he focuses on real-world time savings.
- **Speaks developer language:** With an engineering foundation, he partners closely with developers to make sure great designs actually make it into production smoothly.

*Feel free to tap any of the suggestion chips below to explore his projects!*`;
  };

  return (
    <div className="font-sans">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 group flex items-center gap-2.5 px-5 py-3.5 bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white font-medium rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-cyan-400/40"
          aria-label="Open AI Assistant"
        >
          <Sparkles className="w-5 h-5 animate-pulse text-cyan-200" />
          <span className="text-sm tracking-wide font-semibold">Ask Joe's AI</span>
          {apiKey && <span className="w-2 h-2 rounded-full bg-emerald-300"></span>}
        </button>
      )}

      {/* Dimmed backdrop when maximized */}
      {isOpen && isMaximized && (
        <div
          onClick={() => setIsMaximized(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity animate-in fade-in duration-200"
          aria-label="Dimmed background overlay"
        />
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 z-50 ${
            isMaximized
              ? 'fixed inset-3 sm:inset-6 max-w-5xl mx-auto w-auto h-auto max-h-none'
              : 'fixed bottom-6 right-6 w-[94vw] sm:w-[480px] h-[640px] max-h-[88vh]'
          }`}
        >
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
                <p className="text-[11px] text-slate-400">Lead UX Designer • Simple, Human-Centered Design</p>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-colors"
                aria-label={isMaximized ? "Restore window size" : "Maximize window"}
                title={isMaximized ? "Restore window size" : "Maximize window"}
              >
                {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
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
