"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { WARRANTY_FAQS } from "@/lib/products";

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-surface border border-divider rounded-xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-1">
        <h3 className="font-headline text-headline-md text-ink">
          Câu hỏi thường gặp về chọn máy &amp; bảo hành
        </h3>
        <p className="font-body text-body-md text-ink-muted">
          Giải đáp nhanh các thắc mắc phổ biến khi đặt bơm từ tỉnh và bảo hành tại tiệm.
        </p>
      </div>

      <div className="divide-y divide-divider border-t border-divider">
        {WARRANTY_FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="py-1">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full py-3 flex items-center justify-between gap-gutter-md text-left group"
              >
                <span className="font-title text-[14px] md:text-title-md text-ink group-hover:text-accent transition-colors">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-ink" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-4 pr-6 font-body text-body-md text-ink-muted leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
