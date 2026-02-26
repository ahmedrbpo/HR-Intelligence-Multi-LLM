/**
 * LLM Provider Definitions
 * Central registry of all supported AI providers.
 * Add a new provider here to make it available throughout the app.
 */

export const PROVIDERS = {
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic Claude',
    shortName: 'Claude',
    logo: '🟠',
    color: '#D4651F',
    gradient: 'linear-gradient(135deg, #f97316, #dc6b1e)',
    bgLight: 'rgba(249,115,22,0.08)',
    border: 'rgba(249,115,22,0.25)',
    defaultModel: 'claude-sonnet-4-20250514',
    models: [
      { id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4 (Recommended)' },
      { id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5 (Fast)' },
    ],
    envKey: 'REACT_APP_ANTHROPIC_API_KEY',
    docsUrl: 'https://console.anthropic.com/',
    description: 'Most accurate for structured HR documents',
    badge: 'Most Accurate',
  },

  openai: {
    id: 'openai',
    name: 'OpenAI GPT',
    shortName: 'GPT',
    logo: '🟢',
    color: '#10A37F',
    gradient: 'linear-gradient(135deg, #10a37f, #0d8a6b)',
    bgLight: 'rgba(16,163,127,0.08)',
    border: 'rgba(16,163,127,0.25)',
    defaultModel: 'gpt-4o',
    models: [
      { id: 'gpt-4o', label: 'GPT-4o (Recommended)' },
      { id: 'gpt-4o-mini', label: 'GPT-4o Mini (Fast & Cheap)' },
      { id: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
      { id: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (Budget)' },
    ],
    envKey: 'REACT_APP_OPENAI_API_KEY',
    docsUrl: 'https://platform.openai.com/api-keys',
    description: 'Widely used, great for general tasks',
    badge: 'Most Popular',
  },

  huggingface: {
    id: 'huggingface',
    name: 'Hugging Face',
    shortName: 'HF',
    logo: '🤗',
    color: '#FF9D00',
    gradient: 'linear-gradient(135deg, #ff9d00, #e08800)',
    bgLight: 'rgba(255,157,0,0.08)',
    border: 'rgba(255,157,0,0.25)',
    defaultModel: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
    models: [
      { id: 'mistralai/Mixtral-8x7B-Instruct-v0.1', label: 'Mixtral 8x7B (Recommended)' },
      { id: 'meta-llama/Meta-Llama-3-8B-Instruct', label: 'Llama 3 8B' },
      { id: 'microsoft/Phi-3-mini-4k-instruct', label: 'Phi-3 Mini (Lightweight)' },
      { id: 'HuggingFaceH4/zephyr-7b-beta', label: 'Zephyr 7B Beta' },
    ],
    envKey: 'REACT_APP_HUGGINGFACE_API_KEY',
    docsUrl: 'https://huggingface.co/settings/tokens',
    description: 'Open-source models, free tier available',
    badge: 'Open Source',
  },

  perplexity: {
    id: 'perplexity',
    name: 'Perplexity AI',
    shortName: 'Perplexity',
    logo: '🔵',
    color: '#1D9BF0',
    gradient: 'linear-gradient(135deg, #1d9bf0, #1481cc)',
    bgLight: 'rgba(29,155,240,0.08)',
    border: 'rgba(29,155,240,0.25)',
    defaultModel: 'llama-3.1-sonar-large-128k-online',
    models: [
      { id: 'llama-3.1-sonar-large-128k-online', label: 'Sonar Large (Recommended)' },
      { id: 'llama-3.1-sonar-small-128k-online', label: 'Sonar Small (Fast)' },
      { id: 'llama-3.1-sonar-huge-128k-online', label: 'Sonar Huge (Most Capable)' },
    ],
    envKey: 'REACT_APP_PERPLEXITY_API_KEY',
    docsUrl: 'https://www.perplexity.ai/settings/api',
    description: 'Real-time web search + AI reasoning',
    badge: 'Web-Grounded',
  },
};

export const PROVIDER_LIST = Object.values(PROVIDERS);

/**
 * Get a provider config by ID.
 */
export function getProvider(id) {
  return PROVIDERS[id] || PROVIDERS.anthropic;
}
