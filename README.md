# Solis Web Tech – Next.js + Tailwind + Framer Code Components

## Run locally
```bash
npm i
cp .env.local.example .env.local # fill SMTP_PASS
npm run dev
```

## Deploy
- Vercel recommended. Next.js API at `/api/contact` sends mail via Hostinger SMTP.

## Framer (Code Components)
1. Push this repo to GitHub.
2. In Framer: Insert → Code → Add Package / Connect Repo → select your repo.
3. Drag components: `Hero`, `CTA`, `ServicesGrid`, `PackagesGrid`, `PortfolioMock`.
4. Edit copy via Props in the right panel.

## Logo
Replace `public/assets/logo.png` with your real logo (we added the one you shared).