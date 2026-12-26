# Project Memory

## Core
SchemeFlow: Government welfare scheme discovery & matching platform.
Stack: React frontend, Lovable Cloud (Supabase/PostgreSQL) backend.
Design: Clean 'government-tech' aesthetic, Tailwind CSS. 
Brand: Standalone identity. Never include 'Lovable' branding or meta tags.
Tech: Rule-based NLP (Regex/keywords), no external APIs.
Languages: English, Hindi, Tamil, Telugu (UI context & Intent recognition).
Auth: Supabase Auth (email/password). Profiles auto-created via trigger.

## Memories
- [NLP Strategy](mem://tech/nlp-strategy) — Rule-based NLP and i18n implementation details for entity/intent extraction
- [Chatbot Logic](mem://features/chatbot-logic) — Domain identification, adaptive questioning, and context reset rules
- [Domain Data Mapping](mem://features/domain-data-mapping) — Required entities to extract per domain
- [Scheme Response Format](mem://features/scheme-response-format) — Strict structured format for presenting scheme recommendations
- [Save System](mem://features/save-system) — Authenticated user dashboard scheme saving logic
- [Landing Page Layout](mem://style/landing-page-layout) — Minimalist brand-focused UI and CTA logic
- [Database Schema](mem://tech/database-schema) — Profiles, schemes, saved_schemes tables with RLS
