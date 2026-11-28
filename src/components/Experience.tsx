"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "Educatumy",
    role: "Machine Learning Intern",
    period: "September 2025 – February 2026",
    location: "Hyderabad",
    bullets: [
      "Analyzed 50K+ records using Python and SQL for machine learning and data analysis tasks.",
      "Built data preprocessing pipelines involving cleaning, transformation, and feature engineering for ML models.",
      "Evaluated machine learning models and supported data-driven analysis through validation and experimentation.",
    ],
  },
  {
    company: "Atharva Data Science Community (ADSC)",
    role: "Technical Lead",
    period: "April 2025 – December 2026",
    location: "Hyderabad",
    bullets: [
      "Organized technical workshops and hackathons, supporting students during technical activities.",
      "Guided students in Data Science and ML through mentoring, doubt-solving, and project support.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-[#111827] border-y border-border-custom relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Professional &amp; Leadership
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Experience
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-[#151B28] border border-border-custom hover:border-white/10 p-6 sm:p-8 rounded-2xl transition-all duration-300 text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/[0.05] pb-4 mb-5">
                <div className="flex items-start space-x-3.5">
                  <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-extrabold text-white">
                      {exp.company}
                    </h4>
                    <p className="text-sm font-semibold text-accent mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-text-secondary">
                  <span className="inline-flex items-center space-x-1.5">
                    <Calendar size={13} className="text-accent" />
                    <span>{exp.period}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1.5">
                    <MapPin size={13} className="text-accent-secondary" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex items-start space-x-2.5 text-sm text-text-secondary leading-relaxed"
                  >
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
