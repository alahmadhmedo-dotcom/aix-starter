# AIX — AI for Everyone

AIX is an early-stage, multilingual AI hub prototype. This repository contains a responsive static website and an optional Cloudflare Pages Function for connecting an AI model provider.

**Important:** AIX is currently a software prototype. No cryptocurrency token has been issued, offered, sold, or listed. The previously discussed 600,000,000 AIX is only a planning assumption and is not an on-chain supply or an investment offer.

## Included
- Responsive dark purple/blue landing page
- English, Arabic (RTL), and German interface
- Chat / writing / coding / translation tabs
- Demo-mode interaction that works without API keys
- Optional server-side AI proxy at `functions/api/chat.js`

## Run locally
Use any static server, for example:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Free deployment with Cloudflare Pages
1. Create a GitHub account and a new repository named `aix-starter`.
2. Upload all files and folders from this project to the repository root.
3. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository. Use the repository root as the build directory; no build command is required.
5. Deploy. The static website should be available on a `pages.dev` address.

Free-plan limits and availability can change; check Cloudflare's current terms before relying on them.

## Enable real AI (optional)
The website works in demo mode without an API key. To enable actual model responses:
1. Create an account with a model provider and review its current free-tier, privacy, and usage terms.
2. In Cloudflare Pages project settings, add `HF_API_TOKEN` as an encrypted secret (never put it in `app.js`, HTML, or public GitHub files).
3. Deploy the included Pages Function.
4. Update the form handler in `app.js` to POST to `/api/chat`, display the returned answer, and handle 503/502 errors. The current frontend intentionally remains in demo mode until this integration is tested.
5. Add rate limiting, abuse protection, privacy notice, and clear usage limits before opening the AI endpoint to the public.

The example model identifier in `functions/api/chat.js` is illustrative; confirm that it is currently available through the selected provider before use. Provider access may incur costs or be subject to quotas.

## Before public launch
- Add a privacy policy, terms of use, contact details, and cookie/analytics disclosure if applicable.
- Do not collect sensitive personal information or store prompts unnecessarily.
- Do not promise investment returns or imply that points will convert into tokens.
- Obtain qualified German/EU legal advice before issuing, offering, marketing, or distributing any crypto-asset. MiCA classification and obligations depend on the actual design and activity.
- Check trademark and domain availability for AIX. The name is not confirmed as legally available.

## Token status
No smart contract, token sale, liquidity pool, or exchange listing is included. The 600,000,000 figure is a proposed maximum supply only; it must not be presented as an issued token until legal review, token design, security review, and deployment are complete.
