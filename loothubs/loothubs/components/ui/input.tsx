import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, type LabelHTMLAttributes, type TextareaHTMLAttributes } from "react";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-line-strong bg-paper px-4 text-[15px] text-ink placeholder:text-muted transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none",
        "focus:border-ink focus:ring-4 focus:ring-ink/5",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-muted transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none resize-none",
        "focus:border-ink focus:ring-4 focus:ring-ink/5",
        className
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mb-2 block text-[13px] font-medium text-ink-soft", className)}
      {...props}
    />
  );
}
