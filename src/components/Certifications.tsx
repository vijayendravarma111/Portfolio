"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certifications = [
  "AWS Cloud Practitioner Essentials",
  "Data Analyst Bootcamp (SQL & Power BI) — Udemy",
  "NPTEL – Machine Learning Using Python Programming",
  "Microsoft Certified: Azure AI Fundamentals (AI-900)",
  "NPTEL – Python for Data Science",
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-20 lg:py-24 bg-[#0B0F19] relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Credentials
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Certifications
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bg-[#151B28] border border-border-custom hover:border-accent/30 p-6 rounded-xl flex items-start space-x-3.5 transition-all duration-300 text-left"
            >
              <div className="p-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent shrink-0">
                <Award size={18} />
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                {cert}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
