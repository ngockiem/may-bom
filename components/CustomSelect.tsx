"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
  image?: string;
  alt?: string;
}

interface CustomSelectProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  rich?: boolean;
  className?: string;
}

export default function CustomSelect({
  label,
  value,
  options,
  onChange,
  rich = false,
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative flex flex-col gap-1.5 ${className}`}>
      <span className="font-label text-label-sm text-ink-muted">{label}</span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between gap-2 bg-surface-subtle hover:bg-surface border rounded-lg transition-colors duration-150 text-left ${
          open ? "border-primary bg-surface" : "border-divider hover:border-outline-strong"
        } ${rich ? "p-2 pr-3 min-h-[52px]" : "px-3 h-[52px]"}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {rich && selected?.image && (
            <div className="relative w-11 h-9 rounded-md overflow-hidden bg-surface border border-divider shrink-0">
              <Image
                src={selected.image}
                alt={selected.alt || ""}
                fill
                sizes="44px"
                quality={75}
                className="object-cover"
              />
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm md:text-[13px] text-ink font-semibold truncate">
              {selected?.label}
            </span>
            {rich && selected?.sublabel && (
              <span className="font-label text-[11px] text-ink-muted truncate">
                {selected.sublabel}
              </span>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-ink-muted shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-ink" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={label}
            data-lenis-prevent
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 bg-surface border border-divider rounded-lg p-1.5 shadow-[0_12px_30px_rgba(20,33,29,0.08)] max-h-[320px] overflow-y-auto"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 rounded-md text-left transition-colors duration-150 ${
                    rich ? "p-2" : "px-3 py-2.5"
                  } ${
                    isSelected
                      ? "bg-surface-subtle text-ink"
                      : "hover:bg-surface-subtle/70 text-ink"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {rich && opt.image && (
                      <div className="relative w-11 h-9 rounded-md overflow-hidden bg-surface-subtle border border-divider shrink-0">
                        <Image
                          src={opt.image}
                          alt={opt.alt || ""}
                          fill
                          sizes="44px"
                          quality={75}
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-col min-w-0">
                      <span
                        className={`font-label text-[13px] truncate ${
                          isSelected ? "font-semibold text-primary" : "font-medium"
                        }`}
                      >
                        {opt.label}
                      </span>
                      {rich && opt.sublabel && (
                        <span className="font-label text-[11px] text-ink-muted truncate">
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                  </div>
                  {isSelected && (
                    <Check
                      className="w-4 h-4 text-accent shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
