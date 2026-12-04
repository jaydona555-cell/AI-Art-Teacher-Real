import { AnimatePresence, motion } from "framer-motion";
import {
  Coins, Check, Lock, Sparkles, Mountain, Palette, Wand2, Loader2,
  Music, Brush, Frame, Star, Clapperboard, Repeat2, Dices, PencilRuler,
  PartyPopper, Sticker, Rocket,
} from "lucide-react";
import { useState } from "react";
import { useReward, type ShopBackground, type ShopItem } from "@/context/RewardContext";

const CHALLENGE_PROMPTS = [
  { subject: "a crowded market scene", medium: "charcoal", constraint: "no more than 5 values — everything is either dark, medium, light, white, or black" },
  { subject: "an empty chair by a window", medium: "watercolor", constraint: "use only complementary colors" },
  { subject: "your morning drink, enlarged 3x", medium: "gouache", constraint: "no outlines allowed — shapes only" },
  { subject: "a landscape from a dream you remember", medium: "oil paint", constraint: "keep every edge soft — no hard lines" },
  { subject: "an animal in clothing", medium: "digital illustration", constraint: "limit yourself to 4 colors" },
  { subject: "a self-portrait as a tree", medium: "any medium", constraint: "express the mood with brushwork, not facial features" },
  { subject: "the inside of a clock", medium: "ink or pencil", constraint: "spend 80% of your time on one small detail" },
  { subject: "a city skyline reflected in water", medium: "any medium", constraint: "the reflection must tell a different story than the skyline" },
];

type Category = "all" | "backgrounds" | "tools" | "cosmetic";

interface ShopItemDef {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: typeof Coins;
  accent: string;
  type: "background" | "item";
  value: string;
  category: Category;
  badge?: string;
}

const SHOP_ITEMS: ShopItemDef[] = [
  {
    id: "greek-mythology",
    name: "Greek Mythology",
    description: "Marble textures with Olympian motifs and gold accents. Transform your studio into a temple of the arts.",
    cost: 75,
    icon: Mountain,
    accent: "from-amber-400 to-yellow-600",
    type: "background",
    value: "greek-mythology",
    category: "backgrounds",
  },
  {
    id: "chinese-art",
    name: "Chinese Art",
    description: "Brush-stroke landscapes with jade greens and ink-wash styling inspired by classical Chinese painting.",
    cost: 75,
    icon: Palette,
    accent: "from-emerald-600 to-teal-800",
    type: "background",
    value: "chinese-art",
    category: "backgrounds",
  },
  {
    id: "generate-masterpiece",
    name: "Generate Masterpiece",
    description: "Commission the AI to generate a unique master image inspired by your past artwork styles. A one-of-a-kind reward.",
    cost: 100,
    icon: Wand2,
    accent: "from-purple-500 to-fuchsia-600",
    type: "item",
    value: "generate-masterpiece",
    category: "tools",
    badge: "Premium",
  },
  {
    id: "generate-speedpaint",
    name: "AI Speedpaint",
    description: "Watch the AI paint your artwork from scratch — a 4-stage progression from rough sketch to finished masterpiece. A mesmerizing replay.",
    cost: 120,
    icon: Clapperboard,
    accent: "from-amber-500 to-rose-500",
    type: "item",
    value: "generate-speedpaint",
    category: "tools",
    badge: "New",
  },
  {
    id: "frame-gold",
    name: "Golden Frame",
    description: "Wrap your next critique in an ornate golden gallery frame. A prestigious touch for your feedback card.",
    cost: 40,
    icon: Frame,
    accent: "from-amber-400 to-orange-500",
    type: "item",
    value: "frame-gold",
    category: "cosmetic",
  },
  {
    id: "frame-baroque",
    name: "Baroque Frame",
    description: "An elaborate baroque frame with carved details. Make every critique feel like a museum exhibition.",
    cost: 60,
    icon: Frame,
    accent: "from-amber-700 to-yellow-800",
    type: "item",
    value: "frame-baroque",
    category: "cosmetic",
  },
  {
    id: "token-doubler",
    name: "Token Doubler",
    description: "Double the tokens from your next artwork critique. Stacks with streak bonuses — a smart investment before a big piece.",
    cost: 45,
    icon: Repeat2,
    accent: "from-emerald-400 to-green-600",
    type: "item",
    value: "token-doubler",
    category: "tools",
    badge: "Boost",
  },
  {
    id: "prompt-generator",
    name: "Challenge Generator",
    description: "Roll a unique art challenge — subject, medium, and constraint — to push your skills beyond your comfort zone.",
    cost: 30,
    icon: Dices,
    accent: "from-indigo-400 to-blue-600",
    type: "item",
    value: "prompt-generator",
    category: "tools",
    badge: "Reusable",
  },
  {
    id: "sketch-pro-tools",
    name: "Pro Sketching Kit",
    description: "Unlock extra brush colors, pencil textures, and precision sizes in your Workspace canvas.",
    cost: 55,
    icon: PencilRuler,
    accent: "from-slate-500 to-gray-700",
    type: "item",
    value: "sketch-pro-tools",
    category: "tools",
  },
  {
    id: "pack-nature",
    name: "Nature Sticker Pack",
    description: "Decorate your critiques with leaves, flowers, and botanical stickers from the natural world.",
    cost: 25,
    icon: Sticker,
    accent: "from-lime-400 to-emerald-600",
    type: "item",
    value: "pack-nature",
    category: "cosmetic",
  },
  {
    id: "pack-cosmic",
    name: "Cosmic Sticker Pack",
    description: "Stars, planets, and galaxies to orbit your feedback cards. The final frontier of decoration.",
    cost: 45,
    icon: Rocket,
    accent: "from-violet-500 to-purple-700",
    type: "item",
    value: "pack-cosmic",
    category: "cosmetic",
  },
  {
    id: "frame-neon",
    name: "Neon Frame",
    description: "An electric glowing border around your next critique. Bold, modern, and impossible to miss.",
    cost: 50,
    icon: Frame,
    accent: "from-cyan-400 to-blue-500",
    type: "item",
    value: "frame-neon",
    category: "cosmetic",
  },
  {
    id: "confetti-celebration",
    name: "Confetti Cannon",
    description: "Fire a burst of celebration confetti across your screen whenever you want to mark a milestone.",
    cost: 20,
    icon: PartyPopper,
    accent: "from-pink-400 to-rose-600",
    type: "item",
    value: "confetti-celebration",
    category: "cosmetic",
    badge: "Fun",
  },
  {
    id: "ambient-sounds",
    name: "Ambient Studio Sounds",
    description: "Unlock background ambient audio — gentle brushstrokes, birdsong, or rain — while you create and reflect.",
    cost: 50,
    icon: Music,
    accent: "from-sky-400 to-blue-600",
    type: "item",
    value: "ambient-sounds",
    category: "tools",
  },
  {
    id: "critique-spotlight",
    name: "Critique Spotlight",
    description: "A dramatic spotlight effect illuminates your artwork during analysis. Makes the review feel cinematic.",
    cost: 35,
    icon: Star,
    accent: "from-yellow-400 to-amber-500",
    type: "item",
    value: "critique-spotlight",
    category: "cosmetic",
  },
  {
    id: "extra-critique",
    name: "Deep Dive Critique",
    description: "Unlock an extended, more detailed critique with additional technique recommendations and master studies.",
    cost: 80,
    icon: Brush,
    accent: "from-rose-400 to-pink-600",
    type: "item",
    value: "extra-critique",
    category: "tools",
    badge: "Best Value",
  },
];

const CATEGORIES: { value: Category; label: string }[] = [
  { value: "all", label: "All Items" },
  { value: "backgrounds", label: "Backgrounds" },
  { value: "tools", label: "Tools" },
  { value: "cosmetic", label: "Cosmetic" },
];

interface TokenShopProps {
  open: boolean;
  onClose: () => void;
  onGenerateMasterpiece: () => void;
  onGenerateSpeedpaint: () => void;
  onTokenDoubler?: () => void;
}

export default function TokenShop({ open, onClose, onGenerateMasterpiece, onGenerateSpeedpaint, onTokenDoubler }: TokenShopProps) {
  const { tokens, purchasedBackgrounds, purchasedItems, activeBackground, purchaseBackground, purchaseItem, consumeItem, setActiveBackground } = useReward();
  const [generating, setGenerating] = useState(false);
  const [category, setCategory] = useState<Category>("all");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [coinBurst, setCoinBurst] = useState<number | null>(null);
  const [pulseId, setPulseId] = useState<string | null>(null);
  const [challenge, setChallenge] = useState<typeof CHALLENGE_PROMPTS[0] | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    if (type === "success") {
      setCoinBurst(Date.now());
      setTimeout(() => setCoinBurst(null), 1200);
    }
    setTimeout(() => setToast(null), 2800);
  };

  const handlePurchase = (item: ShopItemDef) => {
    setPulseId(item.id);
    setTimeout(() => setPulseId(null), 600);
    if (item.type === "background") {
      if (purchasedBackgrounds.includes(item.value as ShopBackground)) {
        setActiveBackground(activeBackground === item.value as ShopBackground ? null : item.value as ShopBackground);
        showToast(activeBackground === item.value as ShopBackground ? `${item.name} deactivated` : `${item.name} activated!`);
      } else if (purchaseBackground(item.value as ShopBackground, item.cost)) {
        showToast(`${item.name} unlocked! -${item.cost} tokens`);
      } else {
        showToast("Not enough tokens!", "error");
      }
    } else {
      if (item.value === "generate-masterpiece") {
        if (purchasedItems.includes(item.value as ShopItem)) {
          triggerMasterpiece();
        } else if (purchaseItem(item.value as ShopItem, item.cost)) {
          showToast("Masterpiece commissioned!", "success");
          triggerMasterpiece();
        } else {
          showToast("Not enough tokens!", "error");
        }
      } else if (item.value === "generate-speedpaint") {
        if (purchasedItems.includes(item.value as ShopItem)) {
          triggerSpeedpaint();
        } else if (purchaseItem(item.value as ShopItem, item.cost)) {
          showToast("Speedpaint commissioned!", "success");
          triggerSpeedpaint();
        } else {
          showToast("Not enough tokens!", "error");
        }
      } else if (item.value === "prompt-generator") {
        const roll = CHALLENGE_PROMPTS[Math.floor(Math.random() * CHALLENGE_PROMPTS.length)];
        setChallenge(roll);
        showToast("Challenge rolled — see below!", "success");
      } else if (item.value === "confetti-celebration") {
        if (purchasedItems.includes(item.value as ShopItem)) {
          showToast("Confetti is a one-time unlock — it lives in your toolbar!", "error");
        } else if (purchaseItem(item.value as ShopItem, item.cost)) {
          showToast("Confetti Cannon unlocked! Check the toolbar.", "success");
        } else {
          showToast("Not enough tokens!", "error");
        }
      } else if (item.value === "token-doubler") {
        if (purchasedItems.includes(item.value as ShopItem)) {
          showToast("Doubler already armed for your next critique!", "error");
        } else if (purchaseItem(item.value as ShopItem, item.cost)) {
          if (onTokenDoubler) onTokenDoubler();
          consumeItem("token-doubler");
          showToast("Token Doubler armed — next critique pays double!", "success");
        } else {
          showToast("Not enough tokens!", "error");
        }
      } else {
        if (!purchasedItems.includes(item.value as ShopItem)) {
          if (purchaseItem(item.value as ShopItem, item.cost)) {
            showToast(`${item.name} unlocked! -${item.cost} tokens`);
          } else {
            showToast("Not enough tokens!", "error");
          }
        } else {
          showToast(`${item.name} already owned`, "error");
        }
      }
    }
  };

  const triggerMasterpiece = () => {
    setGenerating(true);
    onGenerateMasterpiece();
  };

  const triggerSpeedpaint = () => {
    setGenerating(true);
    onGenerateSpeedpaint();
  };

  const filteredItems = category === "all" ? SHOP_ITEMS : SHOP_ITEMS.filter((i) => i.category === category);

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-deep-earth/50 backdrop-blur-sm" />

      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-cream rounded-3xl shadow-card-warm border border-sand/50 w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-pastel-amber/50 to-pastel-coral/40 px-6 py-5 border-b border-sand/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-amber to-accent-coral flex items-center justify-center shadow-sticker">
              <Coins size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-deep-earth">Token Shop</h2>
              <p className="text-xs text-muted-brown">Spend your earned tokens to unlock premium features</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white/70 rounded-full px-3 py-1.5 border border-accent-amber/30">
              <Coins size={14} className="text-accent-amber-deep" />
              <span className="font-bold text-deep-earth text-sm tabular-nums">{tokens}</span>
            </div>
            <button
              onClick={onClose}
              className="text-muted-brown hover:text-deep-earth text-sm font-medium transition-colors"
              aria-label="Close shop"
            >
              Close
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 px-6 pt-4 pb-2 border-b border-sand/30">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={`text-xs font-semibold rounded-full px-3.5 py-1.5 transition-all ${
                category === cat.value
                  ? "bg-gradient-to-r from-accent-amber to-accent-coral text-white shadow-sticker"
                  : "bg-white/50 text-muted-brown hover:bg-white/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="overflow-y-auto scroll-warm p-6 space-y-3">
          {filteredItems.map((item) => {
            const isBg = item.type === "background";
            const bgValue = item.value as ShopBackground;
            const itemValue = item.value as ShopItem;
            const isPurchased = isBg ? purchasedBackgrounds.includes(bgValue) : purchasedItems.includes(itemValue);
            const isActive = isBg && activeBackground === bgValue;
            const canAfford = tokens >= item.cost;
            const disabled = !isPurchased && !canAfford;
            const Icon = item.icon;
            const isMasterpiece = item.value === "generate-masterpiece";
            const isSpeedpaint = item.value === "generate-speedpaint";

            return (
              <motion.div
                key={item.id}
                layout
                className={`relative bg-white/70 rounded-2xl border-2 p-4 transition-all duration-200 ${
                  isActive ? "border-accent-sage shadow-glow-sage" : isPurchased ? "border-accent-sage/40" : disabled ? "border-sand/40 opacity-60" : "border-sand/50 hover:border-accent-amber/40"
                }`}
              >
                {item.badge && (
                  <div className="absolute -top-2 right-3 bg-gradient-to-r from-accent-rose to-accent-coral text-white text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full shadow-sticker">
                    {item.badge}
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center shadow-sticker`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-deep-earth text-base">{item.name}</h3>
                    <p className="text-sm text-muted-brown leading-relaxed mt-0.5">{item.description}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1.5">
                        <Coins size={14} className="text-accent-amber-deep" />
                        <span className="font-semibold text-deep-earth text-sm">{item.cost} tokens</span>
                      </div>

                      {isPurchased ? (
                        isMasterpiece ? (
                          <button
                            onClick={() => handlePurchase(item)}
                            className={`inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-4 py-2 bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white hover:shadow-glow-rose transition-all ${pulseId === item.id ? 'animate-pulse-soft scale-110' : ''}`}
                          >
                            <Sparkles size={14} /> Generate
                          </button>
                        ) : isSpeedpaint ? (
                          <button
                            onClick={() => handlePurchase(item)}
                            className={`inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white hover:shadow-glow-amber transition-all ${pulseId === item.id ? 'animate-pulse-soft scale-110' : ''}`}
                          >
                            <Clapperboard size={14} /> Play
                          </button>
                        ) : (
                          <button
                            onClick={() => handlePurchase(item)}
                            className={`inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-4 py-2 transition-all ${
                              isActive
                                ? "bg-accent-sage text-white"
                                : "bg-pastel-sage/40 text-accent-sage hover:bg-pastel-sage/60"
                            } ${pulseId === item.id ? 'scale-110' : ''}`}
                          >
                            {isActive ? (<><Check size={14} /> Active</>) : isBg ? (<><Sparkles size={14} /> Activate</>) : (<><Check size={14} /> Owned</>)}
                          </button>
                        )
                      ) : (isMasterpiece || isSpeedpaint) && generating ? (
                        <div className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-brown px-4 py-2">
                          <Loader2 size={14} className="animate-spin" /> Generating...
                        </div>
                      ) : (
                        <button
                          onClick={() => handlePurchase(item)}
                          disabled={disabled}
                          className={`inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-4 py-2 transition-all ${
                            disabled
                              ? "bg-sand/40 text-warm-taupe cursor-not-allowed"
                              : "bg-gradient-to-r from-accent-amber to-accent-coral text-white hover:shadow-glow-amber"
                          } ${pulseId === item.id ? 'scale-110' : ''}`}
                        >
                          {disabled ? <><Lock size={14} /> Locked</> : <><Coins size={14} /> Purchase</>}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Challenge result */}
        {challenge && (
          <div className="mx-6 mb-4 mt-3 bg-gradient-to-br from-indigo-50 to-blue-50 border-2 border-indigo-200 rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">Your Art Challenge</p>
                <p className="font-display text-base font-bold text-deep-earth">Draw {challenge.subject}</p>
                <p className="text-sm text-muted-brown mt-1">Medium: <span className="font-medium text-deep-earth">{challenge.medium}</span></p>
                <p className="text-sm text-muted-brown mt-0.5">Constraint: <span className="font-medium text-deep-earth">{challenge.constraint}</span></p>
              </div>
              <button onClick={() => setChallenge(null)} className="text-indigo-300 hover:text-indigo-500 text-lg leading-none">×</button>
            </div>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] font-bold px-6 py-3.5 rounded-full text-sm whitespace-nowrap shadow-2xl ${
              toast.type === "success"
                ? "bg-gradient-to-r from-accent-amber via-accent-coral to-accent-rose text-white shadow-glow-amber"
                : "bg-gradient-to-r from-accent-rose to-accent-coral text-white"
            }`}
          >
            <span className="relative z-10">{toast.msg}</span>
            {coinBurst && toast.type === "success" && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => {
                  const angle = (i / 8) * Math.PI * 2;
                  const dist = 60 + Math.random() * 40;
                  return (
                    <motion.div
                      key={`${coinBurst}-${i}`}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                      animate={{ opacity: 0, x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: 1.2 }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="absolute top-1/2 left-1/2 w-4 h-4 -ml-2 -mt-2 rounded-full bg-accent-amber shadow-glow-amber"
                    />
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
