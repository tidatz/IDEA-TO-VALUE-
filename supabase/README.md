# Database readiness
schema.sql is a reviewed-source candidate, not an applied migration. Generate a migration using the installed Supabase CLI, start an isolated local project, apply schema, run real RLS tests/advisors and obtain owner approval before remote migration. No project ID or production credentials are assumed.
