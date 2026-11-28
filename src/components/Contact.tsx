"use client";

import { Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-[#111827] border-t border-border-custom relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-width-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Contact
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
          <p className="text-base text-text-secondary leading-relaxed mt-5">
            Open to opportunities in Data Science, Machine Learning, Data Analytics, and AI Engineering.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-[#151B28] border border-border-custom rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <a
              href="mailto:vijayendravarma444@gmail.com"
              className="flex items-center space-x-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary hover:text-accent hover:border-accent/40 transition-colors"
            >
              <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0 text-left">
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-secondary block">
                  Email
                </span>
                <span className="text-sm font-semibold truncate block">
                  vijayendravarma444@gmail.com
                </span>
              </div>
            </a>

            <div className="flex items-center space-x-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary">
              <div className="p-2.5 rounded-lg bg-accent-secondary/10 border border-accent-secondary/20 text-accent-secondary shrink-0">
                <MapPin size={18} />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-secondary block">
                  Location
                </span>
                <span className="text-sm font-semibold block">
                  Hyderabad, India
                </span>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/vijayendravarma100/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary hover:text-accent hover:border-accent/40 transition-colors"
            >
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-accent shrink-0">
                <Linkedin size={18} />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-secondary block">
                  LinkedIn
                </span>
                <span className="text-sm font-semibold block">
                  vijayendravarma100
                </span>
              </div>
            </a>

            <a
              href="https://github.com/vijayendravarma111"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary hover:text-accent hover:border-accent/40 transition-colors"
            >
              <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-accent shrink-0">
                <Github size={18} />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-mono uppercase tracking-wider text-text-secondary block">
                  GitHub
                </span>
                <span className="text-sm font-semibold block">
                  vijayendravarma111
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
