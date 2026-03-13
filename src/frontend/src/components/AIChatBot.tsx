/**
 * AIChatBot - Floating AI assistant for TECH NOVA
 * Helps users search for products, brands, and deals.
 */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "user" | "bot";

interface Message {
  id: number;
  role: Role;
  text: string;
  chips?: string[];
}

// ─── Knowledge Base ───────────────────────────────────────────────────────────

const BRAND_INFO: Record<string, { desc: string; url: string }> = {
  apple: {
    desc: "Apple makes premium iPhones, MacBooks, AirPods, and Apple Watch. World-renowned for design and ecosystem.",
    url: "https://www.apple.com/",
  },
  samsung: {
    desc: "Samsung offers flagship Galaxy smartphones, QLED TVs, Galaxy Buds earbuds, and cutting-edge home appliances.",
    url: "https://www.samsung.com",
  },
  dell: {
    desc: "Dell is a leader in laptops, desktops, and monitors – known for XPS, Inspiron, and Alienware gaming lines.",
    url: "https://www.dell.com",
  },
  sony: {
    desc: "Sony crafts premium audio (WH-1000XM5), PlayStation consoles, cameras, and OLED TVs.",
    url: "https://www.sony.com",
  },
  hp: {
    desc: "HP provides reliable laptops (Spectre, Envy, Pavilion), printers, and workstations for home and business.",
    url: "https://www.hp.com",
  },
  lenovo: {
    desc: "Lenovo ThinkPad and Legion laptops are trusted by professionals and gamers alike.",
    url: "https://www.lenovo.com",
  },
  asus: {
    desc: "ASUS delivers innovative ROG gaming gear, ZenBook ultrabooks, and premium monitors.",
    url: "https://www.asus.com",
  },
  lg: {
    desc: "LG makes OLED TVs, gram laptops, and ThinQ smart home appliances.",
    url: "https://www.lg.com",
  },
  microsoft: {
    desc: "Microsoft Surface laptops and tablets bring Windows productivity to life.",
    url: "https://www.microsoft.com",
  },
  google: {
    desc: "Google Pixel phones and Nest smart home devices set the bar for Android and AI integration.",
    url: "https://store.google.com",
  },
  xiaomi: {
    desc: "Xiaomi delivers feature-rich smartphones, smart TVs, and IoT gadgets at competitive prices.",
    url: "https://www.mi.com",
  },
  oneplus: {
    desc: "OnePlus phones are flagship killers — fast, smooth, and beautifully designed.",
    url: "https://www.oneplus.com",
  },
  realme: {
    desc: "Realme brings trendy smartphones with great specs at budget-friendly prices.",
    url: "https://www.realme.com",
  },
  nothing: {
    desc: "Nothing Phone features a unique transparent Glyph interface that's turning heads in 2024.",
    url: "https://nothing.tech",
  },
  oppo: {
    desc: "OPPO specialises in camera-centric smartphones with fast-charge technology.",
    url: "https://www.oppo.com",
  },
  vivo: {
    desc: "Vivo is known for innovative pop-up cameras, thin designs, and excellent audio.",
    url: "https://www.vivo.com",
  },
};

const CATEGORY_INFO: Record<string, string> = {
  smartwatch:
    "We carry smartwatches from Apple, Samsung, Xiaomi and more. Prices start from ₹2,999 to ₹89,999. 🕐",
  watch:
    "We carry smartwatches from Apple, Samsung, Xiaomi and more. Prices start from ₹2,999 to ₹89,999. 🕐",
  earbuds:
    "True wireless earbuds from Apple AirPods to Sony WF series. Budget starts at ₹1,499. 🎧",
  earbud:
    "True wireless earbuds from Apple AirPods to Sony WF series. Budget starts at ₹1,499. 🎧",
  headphone:
    "Premium headphones including Sony WH-1000XM5 and Bose QC45. Noise-cancelling options available. 🎵",
  speaker:
    "Bluetooth and smart speakers from JBL, Sony, and Bose. Portable options from ₹1,999. 🔊",
  laptop:
    "Laptops from Dell, HP, Lenovo, ASUS covering every budget — ultrabooks, gaming, and business workstations. 💻",
  phone:
    "Smartphones from Apple, Samsung, OnePlus, Xiaomi and more. Latest flagships to budget picks. 📱",
  smartphone:
    "Smartphones from Apple, Samsung, OnePlus, Xiaomi and more. Latest flagships to budget picks. 📱",
  tablet:
    "iPads, Samsung Galaxy Tabs, and Lenovo tablets for work and entertainment. 📟",
  camera:
    "DSLR, mirrorless, and action cameras from Sony, Canon, and GoPro. 📷",
};

const DISCOUNT_MSG =
  "🎉 **Active Offers on TECH NOVA:**\n\n🌸 **Women's Day Special** – 25% OFF on all Smartwatches! Use code NOVA25 at checkout.\n\n⚡ **Flash Sale (Mar 22–23)** – Flat 15% OFF on ALL gadgets for 48 hours only! Don't miss it!";

const PRICE_MSG =
  "💰 **Price Range Guide (INR):**\n\n• Budget smartphones: ₹5,000 – ₹15,000\n• Mid-range phones: ₹15,000 – ₹40,000\n• Flagship phones: ₹60,000 – ₹1,50,000\n• Budget earbuds: ₹1,499 – ₹5,000\n• Premium earbuds: ₹15,000 – ₹35,000\n• Laptops: ₹25,000 – ₹2,00,000+\n• Smartwatches: ₹2,999 – ₹89,999";

const WELCOME_MSG =
  "👋 Hi! I'm **NOVA AI**, your personal tech shopping assistant.\n\nI can help you:\n🔍 Find products by brand or category\n💸 Discover the best deals and offers\n📦 Explore our gadget catalogue\n\nWhat are you looking for today?";

const FALLBACK_MSG =
  '🤔 I\'m not sure about that, but I\'m here to help! Try asking me about:\n\n• A brand (e.g. "Tell me about Apple")\n• A product (e.g. "Show me laptops")\n• Deals (e.g. "Any discounts?")';

const DEFAULT_CHIPS = ["Best deals 🏷️", "Show laptops 💻", "Top brands 🌟"];

// ─── Bot Logic ────────────────────────────────────────────────────────────────

function getBotResponse(query: string): { text: string; chips: string[] } {
  const q = query.toLowerCase();

  if (/^(hi|hello|hey|good|namaste|sup|yo|howdy)/.test(q)) {
    return {
      text: WELCOME_MSG,
      chips: ["Show laptops 💻", "Best deals 🏷️", "Top brands 🌟"],
    };
  }

  if (/(discount|offer|sale|deal|promo|coupon|off)/.test(q)) {
    return {
      text: DISCOUNT_MSG,
      chips: ["Show smartwatches ⌚", "Browse all products", "Check brands"],
    };
  }

  if (/(price|cost|budget|cheap|afford|expensive|how much|rate)/.test(q)) {
    return {
      text: PRICE_MSG,
      chips: ["Budget phones 📱", "Premium laptops 💻", "Earbuds 🎧"],
    };
  }

  for (const [brand, info] of Object.entries(BRAND_INFO)) {
    if (q.includes(brand)) {
      return {
        text: `🏷️ **${brand.charAt(0).toUpperCase() + brand.slice(1)}**\n\n${info.desc}\n\n👉 Official site: ${info.url}`,
        chips: ["Other brands", "Best deals 🏷️", "Compare products"],
      };
    }
  }

  for (const [cat, desc] of Object.entries(CATEGORY_INFO)) {
    if (q.includes(cat)) {
      return {
        text: `🛍️ **${cat.charAt(0).toUpperCase() + cat.slice(1)}s**\n\n${desc}\n\nBrowse our full catalogue on the Products page!`,
        chips: ["View all products", "Best deals 🏷️", "Filter by brand"],
      };
    }
  }

  if (/laptop/.test(q)) return getBotResponse("laptop");
  if (/phone/.test(q)) return getBotResponse("phone");
  if (/earbud|airpod/.test(q)) return getBotResponse("earbuds");
  if (/brand/.test(q)) {
    return {
      text: "🌟 **Popular Brands on TECH NOVA:**\n\nApple, Samsung, Sony, Dell, HP, Lenovo, ASUS, LG, Microsoft, Google, Xiaomi, OnePlus, Realme, Nothing, OPPO, Vivo.\n\nAsk me about any brand for details!",
      chips: ["Apple 🍎", "Samsung", "Sony"],
    };
  }

  return { text: FALLBACK_MSG, chips: DEFAULT_CHIPS };
}

/** Renders text with **bold** markdown support */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/);
  return (
    <>
      {parts.map((part) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={part}>{part.slice(2, -2)}</strong>
        ) : (
          <span key={part}>{part}</span>
        ),
      )}
    </>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AIChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "bot",
      text: WELCOME_MSG,
      chips: ["Show laptops 💻", "Best deals 🏷️", "Top brands 🌟"],
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally triggers on messages and typing
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: nextId.current++,
      role: "user",
      text: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const { text: botText, chips } = getBotResponse(text);
      const botMsg: Message = {
        id: nextId.current++,
        role: "bot",
        text: botText,
        chips,
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 600);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage(input);
  };

  return (
    <>
      {/* ── Floating Trigger Button ───────────────────────── */}
      <motion.button
        type="button"
        data-ocid="chatbot.open_modal_button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.55 0.2 230), oklch(0.45 0.18 260))",
          boxShadow: "0 8px 32px oklch(0.55 0.2 230 / 0.45)",
        }}
        aria-label="Open NOVA AI Chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* ── Chat Panel ────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-ocid="chatbot.dialog"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed bottom-24 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden"
            style={{
              background: "white",
              boxShadow:
                "0 20px 60px oklch(0.3 0.1 240 / 0.25), 0 4px 16px oklch(0.3 0.1 240 / 0.12)",
              border: "1px solid oklch(0.88 0.05 230)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.18 230), oklch(0.42 0.16 255))",
              }}
            >
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-semibold text-sm tracking-wide">
                    NOVA AI Assistant
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-sky-200" />
                </div>
                <span className="text-sky-200 text-xs">
                  Always here to help you shop smarter
                </span>
              </div>
              <button
                type="button"
                data-ocid="chatbot.close_button"
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Message Area */}
            <ScrollArea className="h-[340px] px-3 py-3">
              <div className="flex flex-col gap-3">
                {messages.map((msg, idx) => (
                  <div
                    key={msg.id}
                    data-ocid={`chatbot.item.${idx + 1}`}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap break-words ${
                        msg.role === "user"
                          ? "text-white rounded-br-sm"
                          : "text-slate-800 rounded-bl-sm"
                      }`}
                      style={
                        msg.role === "user"
                          ? {
                              background:
                                "linear-gradient(135deg, oklch(0.52 0.18 230), oklch(0.45 0.16 255))",
                            }
                          : {
                              background: "oklch(0.96 0.02 230)",
                              border: "1px solid oklch(0.9 0.04 230)",
                            }
                      }
                    >
                      <RichText text={msg.text} />
                    </motion.div>

                    {/* Quick reply chips */}
                    {msg.role === "bot" &&
                      msg.chips &&
                      msg.chips.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.chips.map((chip) => (
                            <button
                              type="button"
                              key={chip}
                              onClick={() => sendMessage(chip)}
                              className="text-[11px] px-2.5 py-1 rounded-full font-medium transition-all hover:scale-105 active:scale-95"
                              style={{
                                background: "oklch(0.94 0.05 230)",
                                color: "oklch(0.38 0.14 240)",
                                border: "1px solid oklch(0.84 0.08 230)",
                              }}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                ))}

                {/* Typing indicator */}
                {typing && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start"
                  >
                    <div
                      className="rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center"
                      style={{
                        background: "oklch(0.96 0.02 230)",
                        border: "1px solid oklch(0.9 0.04 230)",
                      }}
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full block"
                          style={{ background: "oklch(0.55 0.16 230)" }}
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            delay: i * 0.15,
                            repeat: Number.POSITIVE_INFINITY,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={bottomRef} />
              </div>
            </ScrollArea>

            {/* Input Bar */}
            <div
              className="flex items-center gap-2 px-3 py-3"
              style={{ borderTop: "1px solid oklch(0.92 0.04 230)" }}
            >
              <Input
                ref={inputRef}
                data-ocid="chatbot.input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about brands, deals, products…"
                className="flex-1 text-sm h-9 rounded-xl"
                style={{
                  background: "oklch(0.97 0.02 230)",
                  border: "1px solid oklch(0.88 0.06 230)",
                  color: "oklch(0.2 0.05 240)",
                }}
                disabled={typing}
              />
              <Button
                data-ocid="chatbot.submit_button"
                onClick={() => sendMessage(input)}
                disabled={typing || !input.trim()}
                size="icon"
                className="h-9 w-9 rounded-xl flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.18 230), oklch(0.45 0.16 255))",
                }}
                aria-label="Send message"
              >
                <Send className="w-4 h-4 text-white" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
