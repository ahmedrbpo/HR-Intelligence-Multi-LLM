# 📋 GitHub Setup Guide — v2.0 Multi-LLM Edition

---

## Step 1 — Extract & Install

```bash
# Extract the ZIP, then:
cd hr-recruitment-intelligence
npm install
npm start   # Preview at http://localhost:3000
```

---

## Step 2 — Configure API Keys (Two Ways)

### Way A: In the App UI (Easiest)
1. Open the app → click the **provider bar** at the top
2. Select your provider (Anthropic / OpenAI / Hugging Face / Perplexity)
3. Paste your API key → click **Done**
4. Keys are saved in your browser automatically

### Way B: .env file
```bash
cp .env.example .env
# Edit .env:
REACT_APP_ANTHROPIC_API_KEY=sk-ant-...
REACT_APP_OPENAI_API_KEY=sk-...
REACT_APP_HUGGINGFACE_API_KEY=hf_...
REACT_APP_PERPLEXITY_API_KEY=pplx-...
```

---

## Step 3 — Push to GitHub

```bash
git init
git add .
git commit -m "🎉 Initial commit — HR Recruitment Intelligence v2 (Multi-LLM)"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hr-recruitment-intelligence.git
git push -u origin main
```

---

## Step 4 — Deploy to Vercel (Free)

```bash
npm install -g vercel
vercel login
vercel --prod
```

In **Vercel dashboard → Project Settings → Environment Variables**, add whichever keys you want:
- `REACT_APP_ANTHROPIC_API_KEY`
- `REACT_APP_OPENAI_API_KEY`
- `REACT_APP_HUGGINGFACE_API_KEY`
- `REACT_APP_PERPLEXITY_API_KEY`

---

## Step 5 — Getting API Keys

| Provider | URL | Key prefix |
|----------|-----|------------|
| Anthropic | https://console.anthropic.com | `sk-ant-` |
| OpenAI | https://platform.openai.com/api-keys | `sk-` |
| Hugging Face | https://huggingface.co/settings/tokens | `hf_` |
| Perplexity | https://www.perplexity.ai/settings/api | `pplx-` |

> You only need ONE key to start. Add more as needed.

---

## Ongoing Development Commands

```bash
git add .
git commit -m "feat: describe your change"
git push
```
