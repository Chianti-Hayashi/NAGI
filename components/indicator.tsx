"use client";

import { motion } from "framer-motion";

export function Indicator({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[10px] tracking-[0.14em] text-[#1C1F1D]/55">
        <span>{label}</span>
        <span className="font-display text-base tracking-normal text-[#4A5D4E]">{value}</span>
      </div>
      <div className="h-px overflow-hidden bg-[#1C1F1D]/12">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-full bg-[#4A5D4E]"
        />
      </div>
    </div>
  );
}

