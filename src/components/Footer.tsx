"use client";

import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0F19] border-t border-border-custom py-10 relative overflow-hidden">
      <div className="max-width-container flex flex-col md:flex-row items-center justify-between gap-6 text-left">
        <div>
          <span className="text-base sm:text-lg font-black tracking-tight text-white">
            Samudrala Vijayendra Varma
          </span>
          <p className="text-xs text-text-secondary mt-1">
            Computer Science Engineering (Data Science) Undergraduate
          </p>
          <p className="text-[11px] text-text-secondary/50 mt-2 font-mono">
            &copy; {currentYear} Samudrala Vijayendra Varma. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-text-secondary">
          <a href="#home" className="hover:text-accent transition-colors">Home</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#education" className="hover:text-accent transition-colors">Education</a>
          <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
          <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
          <a href="#skills" className="hover:text-accent transition-colors">Skills</a>
          <a href="#certifications" className="hover:text-accent transition-colors">Certifications</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>

        <div className="flex items-center space-x-3">
          <a
            href="https://www.linkedin.com/in/vijayendravarma100/"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded bg-white/[0.02] border border-white/[0.05] text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="https://github.com/vijayendravarma111"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded bg-white/[0.02] border border-white/[0.05] text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-200"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="mailto:vijayendravarma444@gmail.com"
            className="p-2 rounded bg-white/[0.02] border border-white/[0.05] text-text-secondary hover:text-accent hover:border-accent/30 transition-all duration-200"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
