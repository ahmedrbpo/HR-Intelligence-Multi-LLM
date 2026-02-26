/**
 * ProviderSelector Component
 * Beautiful card-based UI for selecting LLM provider,
 * entering API keys, and choosing models.
 */
import React, { useState } from 'react';
import { PROVIDER_LIST } from '../api/providers';
import './ProviderSelector.css';

function KeyInput({ provider, value, onChange }) {
  const [show, setShow] = useState(false);
  const hasKey = value && value.trim().length > 6;

  return (
    <div className="key-input-wrap">
      <div className={`key-field ${hasKey ? 'key-field--valid' : ''}`}>
        <span className="key-field-icon">{hasKey ? '🔑' : '🔒'}</span>
        <input
          type={show ? 'text' : 'password'}
          className="key-input"
          placeholder={`Enter ${provider.shortName} API Key…`}
          value={value}
          onChange={(e) => onChange(provider.id, e.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
        <button
          className="key-toggle"
          onClick={() => setShow((s) => !s)}
          type="button"
          title={show ? 'Hide key' : 'Show key'}
        >
          {show ? '🙈' : '👁️'}
        </button>
        {hasKey && <span className="key-status">✓</span>}
      </div>
      <a
        href={provider.docsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="key-get-link"
      >
        Get API key ↗
      </a>
    </div>
  );
}

function ProviderSelector({
  activeProvider,
  apiKeys,
  selectedModels,
  onSelectProvider,
  onSetApiKey,
  onSetModel,
}) {
  const [expanded, setExpanded] = useState(false);

  const active = PROVIDER_LIST.find((p) => p.id === activeProvider);

  return (
    <div className="ps-wrapper">
      {/* ── Collapsed header ── */}
      <button
        className="ps-header"
        onClick={() => setExpanded((e) => !e)}
        style={{ '--provider-color': active?.color, '--provider-gradient': active?.gradient }}
      >
        <div className="ps-header-left">
          <span className="ps-active-logo">{active?.logo}</span>
          <div className="ps-active-info">
            <span className="ps-active-label">AI Provider</span>
            <span className="ps-active-name">{active?.name}</span>
          </div>
          <span
            className="ps-active-model"
            style={{ background: active?.bgLight, borderColor: active?.border, color: active?.color }}
          >
            {selectedModels[activeProvider]?.split('/').pop()?.replace(/-/g, ' ')}
          </span>
        </div>
        <div className="ps-header-right">
          {apiKeys[activeProvider]?.trim() ? (
            <span className="ps-key-badge ps-key-badge--ok">🔑 Key set</span>
          ) : (
            <span className="ps-key-badge ps-key-badge--warn">⚠ No key</span>
          )}
          <span className={`ps-chevron ${expanded ? 'ps-chevron--up' : ''}`}>▾</span>
        </div>
      </button>

      {/* ── Expanded panel ── */}
      {expanded && (
        <div className="ps-panel">
          <p className="ps-panel-title">Choose your AI provider & configure settings</p>

          {/* Provider Cards */}
          <div className="ps-cards">
            {PROVIDER_LIST.map((provider) => {
              const isActive = provider.id === activeProvider;
              const hasKey = apiKeys[provider.id]?.trim().length > 6;

              return (
                <button
                  key={provider.id}
                  className={`ps-card ${isActive ? 'ps-card--active' : ''}`}
                  style={
                    isActive
                      ? {
                          '--pc': provider.color,
                          '--pg': provider.gradient,
                          '--pb': provider.bgLight,
                          '--pbd': provider.border,
                          background: provider.bgLight,
                          borderColor: provider.color,
                        }
                      : {}
                  }
                  onClick={() => onSelectProvider(provider.id)}
                >
                  <div className="pc-top">
                    <span className="pc-logo">{provider.logo}</span>
                    {isActive && (
                      <span className="pc-active-dot" style={{ background: provider.color }} />
                    )}
                  </div>
                  <div className="pc-name" style={isActive ? { color: provider.color } : {}}>
                    {provider.shortName}
                  </div>
                  <div className="pc-desc">{provider.description}</div>
                  <div className="pc-badge-row">
                    <span
                      className="pc-badge"
                      style={
                        isActive
                          ? { background: provider.gradient, color: '#fff' }
                          : {}
                      }
                    >
                      {provider.badge}
                    </span>
                    {hasKey && <span className="pc-key-dot" title="API key configured">🔑</span>}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active provider config */}
          <div className="ps-config" style={{ borderColor: active?.border }}>
            <div className="ps-config-header" style={{ color: active?.color }}>
              {active?.logo} Configure {active?.name}
            </div>

            {/* API Key */}
            <div className="ps-field">
              <label className="ps-field-label">API Key</label>
              <KeyInput
                provider={active}
                value={apiKeys[activeProvider] || ''}
                onChange={onSetApiKey}
              />
            </div>

            {/* Model Selector */}
            <div className="ps-field">
              <label className="ps-field-label">Model</label>
              <select
                className="ps-select"
                value={selectedModels[activeProvider] || active?.defaultModel}
                onChange={(e) => onSetModel(activeProvider, e.target.value)}
                style={{ '--sel-color': active?.color }}
              >
                {active?.models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Instructions */}
            <div className="ps-instructions">
              <p>
                <strong>How to get your {active?.name} API key:</strong>
              </p>
              <ol>
                {activeProvider === 'anthropic' && (
                  <>
                    <li>Go to <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer">console.anthropic.com</a></li>
                    <li>Sign up / log in → click <strong>API Keys</strong></li>
                    <li>Click <strong>Create Key</strong> and copy it here</li>
                  </>
                )}
                {activeProvider === 'openai' && (
                  <>
                    <li>Go to <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">platform.openai.com/api-keys</a></li>
                    <li>Click <strong>Create new secret key</strong></li>
                    <li>Copy and paste it here — it starts with <code>sk-</code></li>
                  </>
                )}
                {activeProvider === 'huggingface' && (
                  <>
                    <li>Go to <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer">huggingface.co/settings/tokens</a></li>
                    <li>Click <strong>New token</strong> → select <strong>Read</strong> role</li>
                    <li>Copy and paste it here — it starts with <code>hf_</code></li>
                    <li>Note: Some models may take 20–30s to cold start</li>
                  </>
                )}
                {activeProvider === 'perplexity' && (
                  <>
                    <li>Go to <a href="https://www.perplexity.ai/settings/api" target="_blank" rel="noopener noreferrer">perplexity.ai/settings/api</a></li>
                    <li>Click <strong>Generate</strong> under API Keys</li>
                    <li>Copy and paste it here — it starts with <code>pplx-</code></li>
                  </>
                )}
              </ol>
            </div>
          </div>

          <button className="ps-done" onClick={() => setExpanded(false)}>
            ✓ Done — Use {active?.name}
          </button>
        </div>
      )}
    </div>
  );
}

export default ProviderSelector;
