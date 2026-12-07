import { useState } from "react";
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
  bots: "Bots",
  soporte: "Soporte",
};

export default function FaqAccordion({ items }: Props) {
  const initialOpen = items.find((i) => i.openByDefault)?.id ?? items[0]?.id ?? null;
  const [openId, setOpenId] = useState<string | null>(initialOpen);
  const [filter, setFilter] = useState<"all" | FaqEntry["category"]>("all");

  const visibleItems =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CATEGORY_LABELS) as ("all" | FaqEntry["category"])[]).map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                active
                  ? "bg-bg-elevated text-ink-primary font-medium"
                  : "text-ink-muted hover:text-ink-secondary"
              }`}
            >
              {CATEGORY_LABELS[key]}
            </button>
          );
        })}
      </div>

      <div className="minimal-card rounded-xl divide-y hairline-border overflow-hidden">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-bg-elevated/40 transition-colors"
              >
                <span className="font-display text-sm sm:text-base font-medium text-ink-primary">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-ink-primary" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-4 text-sm text-ink-secondary leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
