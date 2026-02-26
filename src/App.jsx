import React, { useState, useEffect } from 'react';
import { useProviderSettings } from './hooks/useProviderSettings';
import ProviderSelector from './components/ProviderSelector';
import JDGenerator from './components/JDGenerator';
import ScreeningReport from './components/ScreeningReport';
import './App.css';

const TABS = [
  { id: 0, label: '✦ JD Generator' },
  { id: 1, label: '✦ Screening Report' },
];

export default function App() {
  const [tab, setTab]       = useState(0);
  const [mounted, setMounted] = useState(false);
  const providerSettings    = useProviderSettings();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Pass only what child components need
  const providerConfig = {
    activeProvider:       providerSettings.activeProvider,
    activeProviderConfig: providerSettings.activeProviderConfig,
    activeApiKey:         providerSettings.activeApiKey,
    activeModel:          providerSettings.activeModel,
  };

  return (
    <div className={`app ${mounted ? 'app--mounted' : ''}`}>
      {/* Background */}
      <div className="bg" aria-hidden="true">
        <div className="blob blob-1" /><div className="blob blob-2" />
        <div className="blob blob-3" /><div className="blob blob-4" />
      </div>

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-eyebrow">
            <span className="live-dot" />
            Coventine Digital — HR Suite
          </div>
          <h1 className="header-title">
            Smarter Recruitment<br />
            <span className="gradient-text">Intelligence</span> Tools
          </h1>
          <p className="header-subtitle">
            AI-powered HR tools supporting <strong>Anthropic Claude</strong>, <strong>OpenAI GPT</strong>,{' '}
            <strong>Hugging Face</strong> and <strong>Perplexity AI</strong> — switch providers anytime.
          </p>
          <div className="header-tags">
            <span className="tag tag-blue">✦ JD Generator</span>
            <span className="tag tag-purple">✦ ATS Screening</span>
            <span className="tag tag-green">✦ PDF Export</span>
            <span className="tag tag-orange">✦ Multi-LLM</span>
          </div>
        </header>

        {/* Provider Selector — always visible */}
        <ProviderSelector
          activeProvider={providerSettings.activeProvider}
          apiKeys={providerSettings.apiKeys}
          selectedModels={providerSettings.selectedModels}
          onSelectProvider={providerSettings.setActiveProvider}
          onSetApiKey={providerSettings.setApiKey}
          onSetModel={providerSettings.setModel}
        />

        {/* Tab nav */}
        <nav className="tab-nav" role="tablist" aria-label="Tool tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn ${tab === t.id ? 'tab-btn--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        <main>
          {tab === 0 && <JDGenerator providerConfig={providerConfig} />}
          {tab === 1 && <ScreeningReport providerConfig={providerConfig} />}
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>
            Built with ❤️ by <strong>Coventine Digital</strong> — Supports{' '}
            <a href="https://anthropic.com" target="_blank" rel="noopener noreferrer">Anthropic</a>,{' '}
            <a href="https://openai.com" target="_blank" rel="noopener noreferrer">OpenAI</a>,{' '}
            <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">Hugging Face</a> &{' '}
            <a href="https://perplexity.ai" target="_blank" rel="noopener noreferrer">Perplexity</a>
          </p>
        </footer>
      </div>
    </div>
  );
}
