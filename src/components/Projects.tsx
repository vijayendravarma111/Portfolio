"use client";

import { motion } from "framer-motion";
import { CheckCircle2, FileText, Activity, ScanLine } from "lucide-react";
import { Github } from "@/components/Icons";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  technologies: string[];
  metrics: string[];
  description: string[];
  github?: string;
  icon: React.ComponentType<{ size?: number }>;
  accent: string;
}

const projects: Project[] = [
  {
    id: "duediligence-pro-ai",
    title: "DueDiligence Pro AI",
    subtitle: "RAG Document Intelligence & Report Generation",
    technologies: [
      "Python",
      "FastAPI",
      "Google Gemini API",
      "RAG",
      "ChromaDB",
      "MySQL",
      "Docker",
    ],
    metrics: ["100+ Page Documents", "RAG + Gemini Embeddings", "ChromaDB Semantic Search"],
    description: [
      "Developed an AI-powered due diligence platform to analyze 100+ page documents using RAG and Gemini.",
      "Implemented semantic search and retrieval-augmented Q&A using Gemini embeddings and ChromaDB.",
      "Built FastAPI APIs with Docker and MySQL for executive summaries and AI-assisted report generation.",
    ],
    github: "https://github.com/vijayendravarma111/DueDiligence-Pro-AI",
    icon: FileText,
    accent: "#00D9FF",
  },
  {
    id: "insightforge-ai",
    title: "InsightForge AI",
    subtitle: "Automated ETL & Customer Churn Prediction",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Scikit-learn", "Docker"],
    metrics: ["7,000+ Customer Records", "84.03% ROC-AUC", "60.73% F1-score"],
    description: [
      "Built an automated ETL pipeline using Python and PostgreSQL to extract, validate, and transform 7,000+ customer records.",
      "Trained Logistic Regression and Random Forest models, achieving 84.03% ROC-AUC and 60.73% F1-score.",
      "Developed FastAPI APIs and an interactive dashboard for churn prediction, batch CSV analysis, and customer risk insights.",
    ],
    icon: Activity,
    accent: "#6366F1",
  },
  {
    id: "medvision-ai",
    title: "MedVision AI",
    subtitle: "Multi-Pipeline Medical Imaging & Explainable AI",
    technologies: ["Python", "PyTorch", "OpenCV", "Gradio", "Streamlit"],
    metrics: ["23K+ Medical Images", "Up to 96.2% Accuracy", "Grad-CAM & PDF Reports"],
    description: [
      "Developed an AI-powered medical imaging platform with separate pipelines for Brain MRI, Bone Fracture, and Chest X-ray analysis.",
      "Trained EfficientNet and DenseNet models on 23K+ medical images, achieving up to 96.2% accuracy across classification tasks.",
      "Implemented Grad-CAM and integrated Gradio with automated PDF reports for AI-assisted medical analysis.",
    ],
    icon: ScanLine,
    accent: "#10B981",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-[#0B0F19] relative overflow-hidden"
    >
      <div className="max-width-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            Selected Work
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">
            Projects
          </h3>
          <div className="w-12 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {projects.map((project, idx) => {
            const IconComponent = project.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-[#151B28] border border-border-custom hover:border-white/15 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 text-left group"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div
                      className="p-3 rounded-xl bg-white/[0.02] border"
                      style={{
                        borderColor: `${project.accent}30`,
                        color: project.accent,
                      }}
                    >
                      <IconComponent size={22} />
                    </div>

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-text-secondary hover:text-accent border border-border-custom bg-white/[0.02] hover:border-accent/40 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        <Github size={14} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  <h4 className="text-xl font-extrabold text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs font-medium text-accent-secondary mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Key Metrics */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {/* Description Bullets */}
                  <ul className="space-y-2.5 mb-6">
                    {project.description.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start space-x-2 text-xs sm:text-sm text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2
                          size={14}
                          className="text-accent shrink-0 mt-1"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="border-t border-white/[0.05] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono bg-white/[0.04] border border-white/[0.06] text-text-primary px-2.5 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
