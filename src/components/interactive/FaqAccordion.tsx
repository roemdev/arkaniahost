import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: "general" | "juegos" | "bots" | "soporte";
  openByDefault?: boolean;
}

interface Props {
  items: FaqEntry[];
}

const CATEGORY_LABELS: Record<"all" | FaqEntry["category"], string> = {
  all: "Todas",
  general: "General",
  juegos: "Juegos",
  bots: "Bots de Discord",
  soporte: "Soporte",
};

export default function FaqAccordion({ items }: Props) {
  const initialOpen = items.find((i) => i.openByDefault)?.id ?? items[0]?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(initialOpen);
  const [filter, setFilter] = useState<"all" | FaqEntry["category"]>("all");

  const visibleItems =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-6">
        {/* Filtros de categoría */}
        <div className="flex flex-wrap justify-center gap-2">
          {(Object.keys(CATEGORY_LABELS) as ("all" | FaqEntry["category"])[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-amber-warm/15 text-amber-warm border border-amber-warm/35"
                    : "bg-white/[0.04] text-ink-muted hover:text-ink-secondary border border-white/[0.06]"
                }`}
              >
                {CATEGORY_LABELS[key]}
              </button>
            );
          })}
        </div>

        {/* Lista de preguntas */}
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`surface-card rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? "border-amber-warm/30" : "border-white/[0.08]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-ink-primary">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-ink-muted shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-sm sm:text-base text-ink-secondary leading-relaxed border-t border-white/[0.05] mt-1 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
