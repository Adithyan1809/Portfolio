import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FlaskConical, Activity, ShieldCheck } from 'lucide-react';
import LatencyCalculator from '../components/blog/widgets/LatencyCalculator';
import ConstrainedDecoderSimulator from '../components/blog/widgets/ConstrainedDecoderSimulator';
import './StaticPages.css';

export default function LabPage() {
  const [activeTab, setActiveTab] = useState('latency');

  useEffect(() => {
    document.title = "Lab — Interactive AI & Systems Demos | Adithyan P.";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="static-page-container">
      <div className="static-ambient-glow" aria-hidden="true" />

      <nav className="static-breadcrumb mono-text">
        <Link to="/" className="static-back-btn">
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>
      </nav>

      <header className="static-header">
        <div className="static-category-badge mono-text">
          <FlaskConical size={13} />
          <span>INTERACTIVE PLAYGROUND • AI LAB</span>
        </div>
        <h1 className="static-main-title">Lab.</h1>
        <p className="static-main-subtitle">
          Try two simulations for real-time video inference and grammar-constrained generation.
        </p>

        {/* Demo switcher tabs */}
        <div className="lab-tabs mono-text">
          <button
            type="button"
            onClick={() => setActiveTab('latency')}
            aria-pressed={activeTab === 'latency'}
            className={`lab-tab-btn ${activeTab === 'latency' ? 'active' : ''}`}
          >
            <Activity size={14} />
            <span>Edge vision simulator</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('decoder')}
            aria-pressed={activeTab === 'decoder'}
            className={`lab-tab-btn ${activeTab === 'decoder' ? 'active' : ''}`}
          >
            <ShieldCheck size={14} />
            <span>Constrained decoder</span>
          </button>
        </div>
      </header>

      {/* Render active interactive simulation */}
      <div className="lab-demo-container">
        {activeTab === 'latency' && (
          <div className="lab-demo-wrapper">
            <div className="lab-demo-intro">
              <h2 className="lab-demo-title">RTSP Ingestion &amp; Hardware Load Simulator</h2>
              <p className="lab-demo-desc">
                Compare how batch size, camera count, and model precision affect estimated end-to-end latency.
              </p>
            </div>
            <LatencyCalculator />
          </div>
        )}

        {activeTab === 'decoder' && (
          <div className="lab-demo-wrapper">
            <div className="lab-demo-intro">
              <h2 className="lab-demo-title">Grammar-Guided Token Masking Engine</h2>
              <p className="lab-demo-desc">
                Step through generation to see which tokens a grammar permits at each stage of a JSON response.
              </p>
            </div>
            <ConstrainedDecoderSimulator />
          </div>
        )}
      </div>
    </div>
  );
}
