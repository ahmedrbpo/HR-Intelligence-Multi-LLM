/**
 * useProviderSettings Hook
 * Manages LLM provider selection, API keys, and model choices.
 * Persists settings to localStorage so they survive page refreshes.
 */
import { useState, useCallback } from 'react';
import { PROVIDERS } from '../api/providers';

const STORAGE_KEY = 'hr_llm_provider_settings';

function loadSavedSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

function getInitialState() {
  const saved = loadSavedSettings();

  // Build key/model maps from env vars or saved settings
  const apiKeys = {};
  const selectedModels = {};

  Object.values(PROVIDERS).forEach((p) => {
    const envKey = process.env[p.envKey] || '';
    apiKeys[p.id] = saved?.apiKeys?.[p.id] || (envKey !== `your_${p.id}_api_key_here` ? envKey : '');
    selectedModels[p.id] = saved?.selectedModels?.[p.id] || p.defaultModel;
  });

  return {
    activeProvider: saved?.activeProvider || 'anthropic',
    apiKeys,
    selectedModels,
  };
}

export function useProviderSettings() {
  const [state, setState] = useState(getInitialState);

  const saveToStorage = useCallback((newState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
    } catch (_) {}
  }, []);

  const setActiveProvider = useCallback((providerId) => {
    setState((prev) => {
      const next = { ...prev, activeProvider: providerId };
      saveToStorage(next);
      return next;
    });
  }, [saveToStorage]);

  const setApiKey = useCallback((providerId, key) => {
    setState((prev) => {
      const next = {
        ...prev,
        apiKeys: { ...prev.apiKeys, [providerId]: key },
      };
      saveToStorage(next);
      return next;
    });
  }, [saveToStorage]);

  const setModel = useCallback((providerId, modelId) => {
    setState((prev) => {
      const next = {
        ...prev,
        selectedModels: { ...prev.selectedModels, [providerId]: modelId },
      };
      saveToStorage(next);
      return next;
    });
  }, [saveToStorage]);

  const activeProviderConfig = PROVIDERS[state.activeProvider];
  const activeApiKey = state.apiKeys[state.activeProvider] || '';
  const activeModel = state.selectedModels[state.activeProvider] || activeProviderConfig?.defaultModel;

  return {
    activeProvider: state.activeProvider,
    activeProviderConfig,
    activeApiKey,
    activeModel,
    apiKeys: state.apiKeys,
    selectedModels: state.selectedModels,
    setActiveProvider,
    setApiKey,
    setModel,
  };
}
