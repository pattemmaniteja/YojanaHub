---
name: Database Schema
description: PostgreSQL tables for profiles, schemes, and saved_schemes with RLS policies
type: feature
---
Tables:
- profiles: user_id (FK auth.users), name, email. Auto-created via trigger on signup.
- schemes: name, description, category, eligibility, benefits, application_process, state, income_limit, min_age, max_age, gender, requires_land, domain. 17 schemes seeded.
- saved_schemes: user_id, scheme_id (FK schemes). Unique constraint on (user_id, scheme_id).

RLS: profiles self-access only. Schemes public read. Saved schemes self-access only.
