"use client";

import { motion } from "framer-motion";
import { Database, BrainCircuit, Sparkles, BarChart3 } from "lucide-react";

const focusAreas = [
  {
    title: "Machine Learning",
    desc: "Data preprocessing, feature engineering, model development, validation, and experimentation with Scikit-learn and PyTorch.",
    icon: BrainCircuit,
    accent: "#00D9FF",
  },
  {
    title: "Data Analytics & ETL",
    desc: "Exploratory data analysis, data cleaning, and automated ETL workflows using Python, SQL, Pandas, NumPy, and Power BI.",
    icon: BarChart3,
    accent: "#6366F1",
  },
  {
    title: "Generative AI & RAG",
    desc: "Retrieval-Augmented Generation pipelines, semantic search, and LLM integration with Google Gemini API and ChromaDB.",
    icon: Sparkles,
    accent: "#10B981",
  },
  {
    title: "Databases & APIs",
    desc: "Building structured data pipelines and FastAPI backend services backed by MySQL, PostgreSQL, and Docker.",
    icon: Database,
    accent: "#F59E0B",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#111827] border-y border-border-custom relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            About Me
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Data Science &amp; Machine Learning Profile
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Exact Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 bg-[#151B28] border border-border-custom rounded-2xl p-7 text-left space-y-5"
          >
            <div className="border-l-4 border-accent pl-4">
              <p className="text-sm font-mono uppercase tracking-wider text-accent">
                Samudrala Vijayendra Varma
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Hyderabad, India
              </p>
            </div>

            <p className="text-text-secondary text-base leading-relaxed">
              I am a Computer Science Engineering undergraduate specializing in Data Science, with hands-on experience in Python, SQL, Machine Learning, ETL, and Data Analytics. I have experience in data preprocessing, feature engineering, model development, and building AI-powered applications. My interests include Machine Learning, Generative AI, and solving real-world problems through data-driven approaches.
            </p>
          </motion.div>

          {/* Right Column: Core Focus Areas */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {focusAreas.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="bg-[#151B28] border border-border-custom hover:border-white/10 p-6 rounded-xl flex flex-col h-full transition-all duration-300 group text-left"
                >
                  <div
                    className="p-3 rounded-lg bg-white/[0.02] border w-fit mb-4"
                    style={{ borderColor: `${item.accent}25` }}
                  >
                    <IconComponent size={20} style={{ color: item.accent }} />
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
