"use client";

import { useState } from "react";
import { Label, Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4 rounded-2xl border border-line px-6 py-16 text-center"
      >
        <CheckCircle2 className="size-8 text-ink" strokeWidth={1.5} />
        <div>
          <p className="text-[16px] font-semibold text-ink">Message envoyé</p>
          <p className="mt-1.5 text-[14px] text-muted">
            Notre équipe vous répondra sous 24 heures.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="flex flex-col gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Nom</Label>
          <Input id="name" placeholder="Votre nom" required />
        </div>
        <div>
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="vous@exemple.com" required />
        </div>
      </div>
      <div>
        <Label htmlFor="subject">Sujet</Label>
        <Input id="subject" placeholder="Comment pouvons-nous vous aider ?" required />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" rows={5} placeholder="Décrivez votre demande…" required />
      </div>
      <Button type="submit" className="mt-1 w-full sm:w-fit" icon={<Send className="size-4" />}>
        Envoyer le message
      </Button>
    </form>
  );
}
