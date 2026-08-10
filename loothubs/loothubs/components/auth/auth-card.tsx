"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

export function AuthCard({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[400px]"
    >
      <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-muted">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-center text-[28px] font-semibold tracking-[-0.02em] text-ink">
        {title}
      </h1>
      <p className="mt-2 text-center text-[14px] leading-relaxed text-muted">{subtitle}</p>

      <div className="mt-8 rounded-2xl border border-line p-7">{children}</div>

      {footer && <p className="mt-6 text-center text-[13.5px] text-muted">{footer}</p>}
    </motion.div>
  );
}
