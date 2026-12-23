"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { STORE_INFO } from "@/lib/products";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 flex flex-col items-center gap-gutter-sm">
      <a
        href={STORE_INFO.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Nhắn Zalo ${STORE_INFO.hotline}`}
        title={`Nhắn Zalo ${STORE_INFO.hotline}`}
        className="w-11 h-11 rounded-full bg-accent text-on-accent hover:bg-primary border border-outline-strong/20 flex items-center justify-center transition-colors duration-150"
      >
        <span className="font-headline text-[11px] font-bold tracking-tight">
          Zalo
        </span>
      </a>
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.0 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="Lên đầu trang"
            title="Lên đầu trang"
            className="w-11 h-11 rounded-full bg-primary text-on-primary hover:bg-accent border border-outline-strong/20 flex items-center justify-center transition-colors duration-150"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
