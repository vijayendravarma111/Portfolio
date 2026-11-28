"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, BrainCircuit, BarChart3, Sparkles, Database, Wrench } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ComponentType<{ size?: number }>;
  accent: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Code2,
    accent: "#00D9FF",
    skills: ["Python", "SQL"],
  },
  {
    title: "Core Computer Science",
    icon: Cpu,
    accent: "#EC4899",
    skills: ["Data Structures & Algorithms", "DBMS", "OOP"],
  },
  {
    title: "Data Science & Machine Learning",
    icon: BrainCircuit,
    accent: "#6366F1",
    skills: ["Machine Learning", "Feature Engineering", "Statistics", "Scikit-learn"],
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    accent: "#10B981",
    skills: ["EDA", "Data Cleaning", "ETL", "Pandas", "NumPy", "Power BI"],
  },
  {
    title: "Artificial Intelligence",
    icon: Sparkles,
    accent: "#A855F7",
    skills: ["Generative AI", "RAG"],
  },
  {
    title: "Databases",
    icon: Database,
    accent: "#F59E0B",
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: Wrench,
    accent: "#38BDF8",
    skills: ["Docker", "Git", "GitHub"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-[#111827] border-y border-border-custom relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Capabilities
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Technical Skills
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-[#151B28] border border-border-custom hover:border-white/10 p-6 rounded-xl flex flex-col transition-all duration-300 text-left"
              >
                <div className="flex items-center space-x-3 border-b border-white/[0.05] pb-4 mb-5">
                  <div
                    className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06]"
                    style={{ color: category.accent }}
                  >
                    <IconComponent size={20} />
                  </div>
                  <h4 className="text-base font-extrabold text-white">
                    {category.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium bg-white/[0.04] border border-white/[0.08] text-text-primary px-3 py-1.5 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
