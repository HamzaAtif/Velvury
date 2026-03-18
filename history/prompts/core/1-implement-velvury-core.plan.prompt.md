---
id: 1
title: implement-velvury-core
stage: plan
date: 2026-03-19
surface: agent
model: gemini
feature: core
branch: main
user: user
command: sp.implement
labels: ["nextjs", "velvury", "core-features"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - src/app/page.tsx
 - src/app/checkout/page.tsx
 - src/app/layout.tsx
 - src/app/globals.css
 - src/components/FloatingWhatsApp.tsx
 - src/components/Logo.tsx
 - src/components/BottomNav.tsx
 - src/components/EidCountdown.tsx
 - src/lib/supabase.ts
 - src/lib/whatsapp.ts
 - supabase/schema.sql
 - .env.local
tests:
 - Run manual test: npm run dev
---

# Prompt
sp.implement (Exact Commands & Code — Run These in Terminal/VSCode)
[
You are now building the full Velvury.pk Next.js app based on the COMPLETE spec and execution plan provided earlier.
Follow these steps precisely...
]

# Response
Core files generated. Run npm run dev and test checkout/WhatsApp flow. When ready for product population from imagesinfo.txt + real Supabase upload + deployment, say: 'Step 3 ready' + provide your real WhatsApp number (already +92 format) + attach/describe logo file.
