import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (/(honeymoon|romantic)/.test(q)) return "For honeymoons, Bali 🌴 and Maldives 🏝️ are our most-loved picks. Kashmir is a stunning domestic alternative.";
  if (/(summer|hot|beat the heat)/.test(q)) return "In summer, head to Manali or Kashmir — cool weather, snow valleys and gorgeous views.";
  if (/(cheap|budget|affordable)/.test(q)) return "Our cheapest option is the Goa Weekend Package starting at ₹8,999.";
  if (/(contact|phone|call|number)/.test(q)) return "You can reach us at +91 98765 43210 or hello@tripnova.com.";
  if (/(book|process|how)/.test(q)) return "Booking is easy: choose a package → open the Booking page → fill the form → we confirm within 24h with your Booking ID.";
  if (/(family|kids)/.test(q)) return "Kerala Family Escape and Dubai Luxury Family are perfect for families.";
  if (/(adventure|trek|hike)/.test(q)) return "Manali Adventure Rush includes trekking, paragliding and river rafting.";
  if (/(solo|alone)/.test(q)) return "Bali Solo Explorer is our top solo-traveller pick — safe, social and full of things to do.";
  if (/(hello|hi|hey)/.test(q)) return "Hi there! 👋 I'm Nova, your travel assistant. Ask me about destinations, packages, or booking.";
  if (/(thanks|thank you)/.test(q)) return "You're welcome! Safe travels ✈️";
  return "I can help with destinations, packages, pricing, and bookings. Try: \"best place for honeymoon?\" or \"cheapest package?\"";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm Nova ✈️ — your AI travel assistant. How can I help plan your trip today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: getBotReply(text) }]);
      setTyping(false);
    }, 800);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open chatbot"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-primary text-primary-foreground shadow-elegant hover:scale-110 transition-smooth grid place-items-center animate-float"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm rounded-2xl bg-card border border-border shadow-elegant overflow-hidden animate-slide-in-right">
          <div className="p-4 bg-gradient-primary text-primary-foreground flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 grid place-items-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-sm">Nova Assistant</div>
              <div className="text-xs opacity-90 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400" /> Online now
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-3 bg-background">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                  m.from === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-muted px-3 py-2.5 rounded-2xl rounded-bl-sm flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-typing" style={{ animationDelay: "0s" }} />
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-typing" style={{ animationDelay: "0.2s" }} />
                  <span className="w-2 h-2 rounded-full bg-foreground/40 animate-typing" style={{ animationDelay: "0.4s" }} />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-border flex gap-2 bg-card">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask me anything..."
              className="flex-1 px-3 py-2 rounded-lg bg-muted border border-transparent focus:border-primary focus:outline-none text-sm"
            />
            <button
              onClick={send}
              className="px-3 rounded-lg bg-gradient-primary text-primary-foreground hover:opacity-95 transition-smooth"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
