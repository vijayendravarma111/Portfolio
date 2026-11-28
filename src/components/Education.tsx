"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export default function Education() {
  return (
    <section
      id="education"
      className="py-20 lg:py-24 bg-[#0B0F19] relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Academic Background
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Education
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl mx-auto bg-[#151B28] border border-border-custom hover:border-accent/30 rounded-2xl p-6 sm:p-8 transition-all duration-300"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start space-x-4 text-left">
              <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                <GraduationCap size={24} />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-extrabold text-white">
                  B.Tech in Computer Science Engineering (Data Science)
                </h4>
                <p className="text-sm sm:text-base font-semibold text-accent-secondary mt-1">
                  Malla Reddy Engineering College
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-mono text-text-secondary">
                  <span className="inline-flex items-center space-x-1.5">
                    <Calendar size={14} className="text-accent" />
                    <span>2023–2027</span>
                  </span>
                  <span className="inline-flex items-center space-x-1.5">
                    <MapPin size={14} className="text-accent" />
                    <span>Hyderabad, India</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 bg-accent/10 border border-accent/25 px-4 py-2 rounded-lg w-fit shrink-0">
              <Award size={16} className="text-accent" />
              <span className="text-sm font-mono font-bold text-white">
                CGPA: 9.0/10
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
