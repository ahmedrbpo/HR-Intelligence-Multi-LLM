/**
 * Unified LLM Service
 * ─────────────────────────────────────────────────────────────────
 * Provides a single callLLM(config) interface that routes to the
 * correct provider API based on the selected provider ID.
 *
 * Supported providers:
 *   - Anthropic Claude
 *   - OpenAI GPT
 *   - Hugging Face Inference API
 *   - Perplexity AI
 */

// ── Anthropic ──────────────────────────────────────────────────────
async function callAnthropic({ apiKey, model, system, userMessage }) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: 1500,
      system,
      messages: [{ role: 'user', content: userMessage }],
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `Anthropic API error ${res.status}`);

  return (data.content || []).map((b) => b.text || '').join('').trim();
}

// ── OpenAI ─────────────────────────────────────────────────────────
async function callOpenAI({ apiKey, model, system, userMessage }) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 1500,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userMessage },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `OpenAI API error ${res.status}`);

  return data.choices?.[0]?.message?.content?.trim() || '';
}

// ── Hugging Face ───────────────────────────────────────────────────
async function callHuggingFace({ apiKey, model, system, userMessage }) {
  // HF Inference API uses a chat completion compatible format for instruct models
  const prompt = `<s>[INST] ${system}\n\n${userMessage} [/INST]`;

  const res = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 1500,
        temperature: 0.4,
        top_p: 0.9,
        do_sample: true,
        return_full_text: false,
      },
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    const msg = data?.error || `Hugging Face API error ${res.status}`;
    // Common HF error: model is loading
    if (msg.includes('loading')) {
      throw new Error('Model is loading on Hugging Face servers. Please wait 20–30 seconds and try again.');
    }
    throw new Error(msg);
  }

  // HF returns an array of generated sequences
  if (Array.isArray(data)) {
    return data[0]?.generated_text?.trim() || '';
  }

  return data?.generated_text?.trim() || '';
}

// ── Perplexity ─────────────────────────────────────────────────────
async function callPerplexity({ apiKey, model, system, userMessage }) {
  const res = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 1500,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userMessage },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `Perplexity API error ${res.status}`);

  return data.choices?.[0]?.message?.content?.trim() || '';
}

// ── Router ─────────────────────────────────────────────────────────

/**
 * Unified LLM call function.
 *
 * @param {Object} config
 * @param {string} config.providerId   - 'anthropic' | 'openai' | 'huggingface' | 'perplexity'
 * @param {string} config.apiKey       - Provider API key
 * @param {string} config.model        - Model ID string
 * @param {string} config.system       - System prompt
 * @param {string} config.userMessage  - User message / task
 * @returns {Promise<string>}          - Generated text response
 */
export async function callLLM({ providerId, apiKey, model, system, userMessage }) {
  if (!apiKey || apiKey.trim() === '') {
    throw new Error(`API key is missing for ${providerId}. Please enter your key in the provider settings.`);
  }

  let result = '';

  switch (providerId) {
    case 'anthropic':
      result = await callAnthropic({ apiKey, model, system, userMessage });
      break;
    case 'openai':
      result = await callOpenAI({ apiKey, model, system, userMessage });
      break;
    case 'huggingface':
      result = await callHuggingFace({ apiKey, model, system, userMessage });
      break;
    case 'perplexity':
      result = await callPerplexity({ apiKey, model, system, userMessage });
      break;
    default:
      throw new Error(`Unknown provider: ${providerId}`);
  }

  if (!result) throw new Error('The AI returned an empty response. Please try again.');
  return result;
}
