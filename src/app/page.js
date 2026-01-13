"use client";
import { motion } from "framer-motion";
import { Zap, Shield, Search, Brain, Share2, Headphones } from "lucide-react";

export default function Home() {
  return (
    <div className="landing-container">
      <section className="hero animate-fade">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <div className="badge glass">Next Gen Link Aggregator</div>
          <h1>Collect thoughts,<br />Unlock <span>Intelligence</span>.</h1>
          <p className="subtitle">
            Stash doesn&apos;t just save links. It reads, summarizes, and connects
            your digital world using Gemini 3&apos;s advanced reasoning.
          </p>
          <div className="hero-btns">
            <a href="/login" className="btn-primary">Start Stashing — It&apos;s Free</a>
            <a href="/#features" className="btn-secondary">Explore Features</a>
          </div>
        </motion.div>

        <div className="hero-preview glass animate-fade" style={{ animationDelay: '0.2s' }}>
          <div className="preview-header">
            <div className="dot"></div><div className="dot"></div><div className="dot"></div>
          </div>
          <div className="preview-body">
            <div className="preview-card glass">
              <div className="card-tag">AI Summarized</div>
              <div className="card-title">Future of Web3 & AI Integration</div>
              <div className="card-text">This article explores the synergy between decentralized networks and generative AI...</div>
              <div className="card-footer">
                <span className="chip">#tech</span><span className="chip">#future</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <h2 className="section-title">Why Stash?</h2>
        <div className="features-grid">
          <FeatureCard
            icon={<Brain size={32} />}
            title="Auto Summaries"
            desc="Gemini 3 reads every link you save and provides a concise 3-sentence summary immediately."
          />
          <FeatureCard
            icon={<Search size={32} />}
            title="Semantic Search"
            desc="Chat with your stash. Ask questions across all your saved articles and get instant answers."
          />
          <FeatureCard
            icon={<Zap size={32} />}
            title="Discovery Stacks"
            desc="AI groups related content into stacks automatically, helping you build deep knowledge."
          />
          <FeatureCard
            icon={<Headphones size={32} />}
            title="Audio Insight"
            desc="Listen to your stash. One-click conversion of articles into short, high-quality audio scripts."
          />
        </div>
      </section>

      <style jsx>{`
        .landing-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          min-height: 80vh;
        }
        .hero h1 span {
          background: linear-gradient(to right, #6366f1, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-btns {
          margin-top: 2.5rem;
          display: flex;
          gap: 1.5rem;
        }
        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: #818cf8;
          margin-bottom: 2rem;
        }
        .hero-preview {
          height: 400px;
          position: relative;
          overflow: hidden;
        }
        .preview-header {
          padding: 1rem;
          display: flex;
          gap: 0.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.1); }
        .preview-body { padding: 2rem; }
        .preview-card {
          padding: 1.5rem;
          max-width: 300px;
        }
        .card-tag { font-size: 0.7rem; color: #6366f1; font-weight: 700; text-transform: uppercase; margin-bottom: 1rem; }
        .card-title { font-weight: 700; margin-bottom: 0.5rem; }
        .card-text { font-size: 0.85rem; color: #94a3b8; }
        .chip { padding: 0.2rem 0.6rem; background: rgba(255,255,255,0.05); border-radius: 100px; font-size: 0.7rem; margin-right: 0.5rem; }

        .features { padding: 8rem 0; }
        .section-title { text-align: center; font-size: 2.5rem; font-weight: 800; margin-bottom: 4rem; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 968px) {
          .hero { grid-template-columns: 1fr; text-align: center; }
          .hero h1 { font-size: 2.5rem; }
          .hero-btns { justify-content: center; }
          .hero-preview { display: none; }
        }
      `}</style>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="glass glass-card">
      <div className="icon" style={{ color: '#6366f1', marginBottom: '1.5rem' }}>{icon}</div>
      <h3>{title}</h3>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.5rem' }}>{desc}</p>
    </div>
  );
}
