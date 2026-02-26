import React, { useState } from 'react';
import { callLLM } from '../api/llmService';
import { JD_SYSTEM_PROMPT } from '../api/prompts';
import MarkdownRenderer from './MarkdownRenderer';
import './TabStyles.css';

export default function JDGenerator({ providerConfig }) {
  const [input, setInput]     = useState('');
  const [output, setOutput]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [copied, setCopied]   = useState(false);

  const generate = async () => {
    if (!input.trim()) return;
    setLoading(true); setError(''); setOutput('');
    try {
      const result = await callLLM({
        providerId:  providerConfig.activeProvider,
        apiKey:      providerConfig.activeApiKey,
        model:       providerConfig.activeModel,
        system:      JD_SYSTEM_PROMPT,
        userMessage: input.trim(),
      });
      setOutput(result);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  const copy = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(()=>setCopied(false),2200); };

  return (
    <div className="tab-grid">
      {/* INPUT */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            <div className="card-icon icon-blue">📝</div>
            <span className="card-title">Job Brief</span>
          </div>
          <span className="chip chip-input">Input</span>
        </div>
        <div className="card-body">
          <label className="field-label">Paste your raw job description</label>
          <textarea className="field-textarea" value={input} onChange={e=>setInput(e.target.value)}
            placeholder={'Paste ANY format — Req ID, title, skills, bullets, free text.\n\nExample:\nReq ID: 10505859\nJob Title: Jira Administrator\nLocation: Pan India, preferred Mumbai\nMust have: Jira 4 years, Confluence 1+ years\nTotal Exp: 6-8 years\n• Administer Jira projects and workflows\n• Manage user access and permissions...'} />
          <p className="field-hint">💡 Every skill, title, location and Req ID you provide will be preserved — nothing is invented.</p>
          {error && <div className="error-box" role="alert">⚠️ {error}</div>}
          <button className="btn btn-blue" onClick={generate} disabled={loading || !input.trim()}>
            {loading
              ? <><span className="spinner spinner-white" /> Generating with {providerConfig.activeProviderConfig?.shortName}…</>
              : `✨ Generate JD via ${providerConfig.activeProviderConfig?.shortName}`}
          </button>
        </div>
      </div>

      {/* OUTPUT */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            <div className="card-icon icon-green">📄</div>
            <span className="card-title">Generated JD</span>
          </div>
          <span className="chip chip-output">Output</span>
        </div>
        <div className="output-shell">
          {loading ? (
            <div className="output-loading">
              <span className="spinner spinner-blue" />
              <span className="loading-text">Crafting your job description…</span>
            </div>
          ) : output ? (
            <>
              <div className="output-scroll"><MarkdownRenderer content={output} /></div>
              <div className="output-toolbar">
                <span className="toolbar-label">Ready to publish</span>
                <button className={`copy-btn ${copied ? 'copied' : ''}`} onClick={copy}>
                  {copied ? '✓ Copied!' : '⎘ Copy Markdown'}
                </button>
              </div>
            </>
          ) : (
            <div className="output-empty">
              <div className="empty-icon">📋</div>
              <span>Your polished job description will appear here</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
