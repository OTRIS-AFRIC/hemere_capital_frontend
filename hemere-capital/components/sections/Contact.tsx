"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-40 bg-brand-blue-deep px-page relative overflow-hidden">
      {/* Background Subtle Logo / Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
        <span className="text-[40vw] font-bold select-none">H</span>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Header - Editorial Style */}
        <div className="text-center mb-20">
          <FadeIn>
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
              Me contacter
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-4">
              Laisser un <span className="font-accent italic text-brand-yellow font-normal">message?</span>
            </h2>
            <div className="h-[1px] w-20 bg-brand-yellow/30 mx-auto mt-8" />
          </FadeIn>
        </div>

        {/* Form Grid */}
        <FadeIn delay={0.2}>
          <form className="space-y-12">
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">

              {/* First Name */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">
                  Votre prénom
                </label>
                <Input
                  placeholder="Prénom"
                  className="h-16 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/10 focus:border-brand-yellow transition-all px-6"
                />
              </div>

              {/* Last Name */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">
                  Votre nom
                </label>
                <Input
                  placeholder="Nom"
                  className="h-16 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/10 focus:border-brand-yellow transition-all px-6"
                />
              </div>

              {/* Email */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">
                  Votre E-mail
                </label>
                <Input
                  type="email"
                  placeholder="Email"
                  className="h-16 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/10 focus:border-brand-yellow transition-all px-6"
                />
              </div>

              {/* Phone */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">
                  Votre Téléphone
                </label>
                <Input
                  type="tel"
                  placeholder="Téléphone"
                  className="h-16 bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/10 focus:border-brand-yellow transition-all px-6"
                />
              </div>

            </div>

            {/* Message */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">
                Votre Message
              </label>
              <Textarea
                placeholder="Votre message"
                className="min-h-[200px] bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/10 focus:border-brand-yellow transition-all px-6 py-6 resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-6">
              <Button
                size="lg"
                className="h-16 px-16 bg-brand-yellow text-brand-blue-deep hover:bg-white hover:text-brand-blue-deep transition-all duration-500 rounded-xl font-bold uppercase tracking-widest group"
              >
                Envoyer
                <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </div>

          </form>
        </FadeIn>

        {/* Legal Note */}
        <div className="mt-20 pt-10 border-t border-white/5 text-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-light">
            Héméré Capital — Confidentialité & Sécurité des données garanties
          </p>
        </div>
      </div>
    </section>
  );
}
