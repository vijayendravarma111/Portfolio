"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Server, Cpu, Database, Layers, BarChart3, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";
import { useState, useEffect } from "react";

type NodeKey = "ingest" | "etl" | "ml" | "rag" | "storage";

interface PipelineNode {
  id: NodeKey;
  label: string;
  sub: string;
  tech: string;
  icon: React.ComponentType<{ size?: number }>;
  logs: string[];
}

const pipelineNodes: PipelineNode[] = [
  {
    id: "ingest",
    label: "Data Ingestion & EDA",
    sub: "Extraction & Validation",
    tech: "Python / SQL",
    icon: BarChart3,
    logs: [
      "Extracting 50K+ records via SQL queries",
      "Validating schema & missing values",
    ],
  },
  {
    id: "etl",
    label: "ETL & Feature Engineering",
    sub: "Cleaning & Transformation",
    tech: "Pandas / NumPy",
    icon: Layers,
    logs: [
      "Running automated ETL pipeline (7,000+ records)",
      "Generating engineered features for training",
    ],
  },
  {
    id: "ml",
    label: "ML & Vision Modeling",
    sub: "Training & Evaluation",
    tech: "Scikit-learn / PyTorch",
    icon: Cpu,
    logs: [
      "InsightForge AI: 84.03% ROC-AUC achieved",
      "MedVision AI: EfficientNet/DenseNet up to 96.2% accuracy",
    ],
  },
  {
    id: "rag",
    label: "Generative AI & RAG",
    sub: "Semantic Retrieval",
    tech: "Gemini API / ChromaDB",
    icon: Server,
    logs: [
      "Indexing 100+ page documents in ChromaDB",
      "Synthesizing due diligence reports via Gemini",
    ],
  },
  {
    id: "storage",
    label: "API & Data Serving",
    sub: "Containerized Storage",
    tech: "FastAPI / Docker / SQL",
    icon: Database,
    logs: [
      "Serving FastAPI inference endpoints in Docker",
      "Persisting analytics to PostgreSQL & MySQL",
    ],
  },
];

export default function Hero() {
  const [activeNode, setActiveNode] = useState<NodeKey>("ingest");
  const [logIndex, setLogIndex] = useState<number>(0);

  const currentNode = pipelineNodes.find((n) => n.id === activeNode) ?? pipelineNodes[0];
  const logText = currentNode.logs[logIndex % currentNode.logs.length];

  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => prev + 1);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((current) => {
        const idx = pipelineNodes.findIndex((n) => n.id === current);
        return pipelineNodes[(idx + 1) % pipelineNodes.length].id;
      });
      setLogIndex(0);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-28 pb-16 bg-[#0B0F19] relative overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-accent-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-width-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Identity & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-left">
          <div className="inline-flex items-center space-x-2 bg-accent/5 border border-accent/15 px-3 py-1.5 rounded-full w-fit">
            <MapPin size={14} className="text-accent" />
            <span className="text-xs font-mono uppercase tracking-widest text-accent">
              Hyderabad, India
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Samudrala
            <br />
            <span className="text-gradient">Vijayendra Varma</span>
          </h1>

          <p className="text-lg md:text-xl font-semibold text-accent-secondary">
            Computer Science (Data Science) Undergraduate
          </p>

          <p className="text-text-secondary text-base leading-relaxed max-w-lg">
            Building practical solutions through Machine Learning, Data Analytics, and Artificial Intelligence.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-accent to-accent-secondary text-bg-primary font-bold px-6 py-3.5 rounded-lg hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href="https://drive.google.com/file/d/11Ps93j2p5C5x2rWtxphYZ_js5FUY7YKX/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center space-x-2 border border-accent/25 text-accent font-semibold px-6 py-3.5 rounded-lg hover:bg-accent/10 transition-all duration-200"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="flex items-center justify-center space-x-2 border border-border-custom bg-white/[0.02] hover:bg-white/[0.06] text-white font-semibold px-6 py-3.5 rounded-lg transition-all duration-200"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href="https://github.com/vijayendravarma111"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono text-text-secondary hover:text-accent transition-colors border border-border-custom bg-white/[0.02] px-3.5 py-2 rounded-lg"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vijayendravarma100/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono text-text-secondary hover:text-accent transition-colors border border-border-custom bg-white/[0.02] px-3.5 py-2 rounded-lg"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Side: ML & Data Pipeline Overview */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-lg glass-effect rounded-xl p-6 border-gradient relative">
            <div className="flex items-center justify-between mb-5">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
              <span className="text-[10px] font-mono text-text-secondary/60 uppercase tracking-wider">
                ML &amp; Data Pipeline
              </span>
            </div>

            <div className="flex flex-col space-y-3 relative">
              {pipelineNodes.map((node) => {
                const IconComponent = node.icon;
                const isActive = activeNode === node.id;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      setActiveNode(node.id);
                      setLogIndex(0);
                    }}
                    className={`w-full flex items-center justify-between p-3.5 rounded-lg border text-left relative z-10 transition-all duration-300 ${
                      isActive
                        ? "bg-bg-secondary border-accent/50 shadow-md shadow-accent/10 translate-x-1.5"
                        : "bg-bg-card/40 border-border-custom hover:border-white/10 hover:bg-bg-card/75"
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div
                        className={`p-2 rounded-lg transition-colors duration-300 ${
                          isActive ? "bg-accent/10 text-accent" : "bg-white/[0.03] text-text-secondary"
                        }`}
                      >
                        <IconComponent size={18} />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-white leading-tight">
                          {node.label}
                        </h2>
                        <p className="text-[11px] text-text-secondary">{node.sub}</p>
                      </div>
                    </div>

                    <span className="text-[11px] font-mono font-semibold bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded text-accent">
                      {node.tech}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-border-custom pt-4">
              <div className="bg-black/40 rounded-lg p-3 border border-border-custom font-mono text-[11px] text-left">
                <div className="flex items-center justify-between border-b border-white/[0.05] pb-1.5 mb-2">
                  <span className="text-[10px] text-accent font-bold uppercase tracking-wider">
                    Workflow Trace
                  </span>
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                </div>
                <div className="text-text-secondary leading-normal min-h-[28px] flex items-center">
                  <span className="text-accent mr-1.5">&gt;</span>
                  <motion.span
                    key={logText}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    {logText}
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
