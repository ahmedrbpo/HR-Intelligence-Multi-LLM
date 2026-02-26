import React, { useState } from 'react';
import { callLLM } from '../api/llmService';
import { SCREENING_SYSTEM_PROMPT } from '../api/prompts';
import MarkdownRenderer from './MarkdownRenderer';
import ScoreCard from './ScoreCard';
import FileUpload from './FileUpload';
import { generateScreeningPDF } from '../utils/pdfGenerator';
import './TabStyles.css';

function extractScore(t) { const m=t.match(/Overall Match Score[^0-9]*(\d+)%/); return m?parseInt(m[1],10):null; }
function extractATS(t)   { const m=t.match(/\*\*(Pass|Borderline|Fail)\*\*/); return m?m[1]:null; }
function extractIntv(t)  { const m=t.match(/\*\*Recommended:\*\*\s*(Yes|Maybe|No)/); return m?m[1]:null; }

export default function ScreeningReport({ providerConfig }) {
  const [jdText, setJdText]     = useState('');
  const [cvText, setCvText]     = useState('');
  const [cvFile, setCvFile]     = useState(null);
  const [report, setReport]     = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [copied, setCopied]     = useState(false);
  const [pdfLoad, setPdfLoad]   = useState(false);

  const generate = async () => {
    if (!jdText.trim() || !cvText.trim()) return;
    setLoading(true); setError(''); setReport('');
    try {
      const result = await callLLM({
        providerId:  providerConfig.activeProvider,
        apiKey:      providerConfig.activeApiKey,
        model:       providerConfig.activeModel,
        system:      SCREENING_SYSTEM_PROMPT,
        userMessage: `JOB DESCRIPTION:\n${jdText.trim()}\n\n---\n\nRESUME:\n${cvText.trim()}`,
      });
      setReport(result);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  };

  const copy = () => { navigator.clipboard.writeText(report); setCopied(true); setTimeout(()=>setCopied(false),2200); };
  const pdf  = async () => {
    setPdfLoad(true);
    try { await generateScreeningPDF(report, providerConfig.activeProviderConfig?.name); }
    catch(e) { setError('PDF error: '+e.message); }
    finally { setPdfLoad(false); }
  };

  const score = report ? extractScore(report) : null;
  const ats   = report ? extractATS(report)   : null;
  const intv  = report ? extractIntv(report)  : null;

  return (
    <div className="tab-grid">
      {/* INPUT */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            <div className="card-icon icon-pink">🔍</div>
            <span className="card-title">Screening Inputs</span>
          </div>
          <span className="chip chip-input">Input</span>
        </div>
        <div className="card-body">
          <label className="field-label">Job Description</label>
          <textarea className="field-textarea field-textarea--sm" value={jdText} onChange={e=>setJdText(e.target.value)} placeholder="Paste the full job description here…" />

          <label className="field-label" style={{marginTop:14}}>Candidate Resume / CV</label>
          <FileUpload file={cvFile}
            onFileRead={(f,t)=>{setCvFile(f);setCvText(t);}}
            onClear={()=>{setCvFile(null);setCvText('');}} />

          <div className="or-divider">
            <div className="or-line"/><span className="or-text">or paste manually</span><div className="or-line"/>
          </div>
          <textarea className="field-textarea field-textarea--sm" value={cvText}
            onChange={e=>{setCvText(e.target.value);if(cvFile)setCvFile(null);}}
            placeholder="Paste resume text here…" />

          {error && <div className="error-box" role="alert">⚠️ {error}</div>}
          <button className="btn btn-pink" onClick={generate} disabled={loading||!jdText.trim()||!cvText.trim()}>
            {loading
              ? <><span className="spinner spinner-white" /> Analyzing with {providerConfig.activeProviderConfig?.shortName}…</>
              : `🔍 Screen via ${providerConfig.activeProviderConfig?.shortName}`}
          </button>
        </div>
      </div>

      {/* OUTPUT */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-left">
            <div className="card-icon icon-violet">📊</div>
            <span className="card-title">HR Screening Report</span>
          </div>
          <span className="chip chip-output">Output</span>
        </div>
        <div className="output-shell">
          {loading ? (
            <div className="output-loading">
              <span className="spinner spinner-violet" />
              <span className="loading-text">Analyzing candidate alignment…</span>
            </div>
          ) : report ? (
            <>
              <div className="output-scroll">
                <ScoreCard score={score} ats={ats} interview={intv} />
                <MarkdownRenderer content={report} />
              </div>
              <div className="output-toolbar">
                <span className="toolbar-label">Confidential</span>
                <div className="toolbar-buttons">
                  <button className={`copy-btn ${copied?'copied':''}`} onClick={copy}>{copied?'✓ Copied!':'⎘ Copy'}</button>
                  <button className="pdf-btn" onClick={pdf} disabled={pdfLoad}>{pdfLoad?'⏳ Exporting…':'⬇ Download PDF'}</button>
                </div>
              </div>
            </>
          ) : (
            <div className="output-empty">
              <div className="empty-icon">🎯</div>
              <span>Upload a resume & paste a JD to generate your screening report</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
