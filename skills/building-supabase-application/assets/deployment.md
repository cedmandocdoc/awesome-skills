---
doc_type: deployment
generated_by: building-supabase-application
---

# {{APP_NAME}} deployment

## Target

| Field | Value |
| --- | --- |
| Project | `{{PROJECT_REF}}` at https://{{PROJECT_REF}}.supabase.co |
| Production branch | `{{PRODUCTION_BRANCH}}` |
| Workflow | `.github/workflows/deploy-supabase.yml` |

## Automatic

A push to `{{PRODUCTION_BRANCH}}` that touches `{{SUPABASE_ROOT}}` rebuilds the database from its migrations and runs every test. Then it applies migrations, settings, Edge Function secrets, functions and buckets to the project.

## Manual setup

| Step | How | Done when | Status |
| --- | --- | --- | --- |
| Production project | Choose the organization and its plan at https://supabase.com/dashboard. The project is created there after you confirm | `supabase projects list` shows `{{PROJECT_REF}}` | todo |
| `SUPABASE_ACCESS_TOKEN` repository secret | Create a token at https://supabase.com/dashboard/account/tokens with an expiry you track, reaching project `{{PROJECT_REF}}`, with {{TOKEN_PERMISSIONS}}. Set it at GitHub → Settings → Secrets and variables → Actions → **New repository secret**, or with `gh secret set SUPABASE_ACCESS_TOKEN` in your own terminal | The CI token check reports every permission granted | todo |
| `{{SECRET_NAME}}` repository secret | Value from {{SECRET_SOURCE}}; set it the same way | `gh secret list` shows `{{SECRET_NAME}}` | todo |
| Mail server | At {{MAIL_PROVIDER}}, verify the sending domain and create the SMTP password | A sign-up email reaches an address outside your team | todo |
| Backups | The Free Plan makes no daily backups; Pro keeps 7 days. Decide whether you need point-in-time recovery at https://supabase.com/dashboard/project/{{PROJECT_REF}}/database/backups/scheduled. Uploaded files aren't in a database backup | You decided and the plan matches | todo |
| First administrator | Sign up in the app, then run `{{FIRST_ADMIN_SQL}}` in the SQL editor at https://supabase.com/dashboard/project/{{PROJECT_REF}}/sql/new | You can do what only an administrator can | todo |

## Run a release again

| When | Command |
| --- | --- |
| Without a new merge | `gh workflow run deploy-supabase.yml --ref {{PRODUCTION_BRANCH}}` |
| After setting a secret or fixing the token | `gh run rerun <run-id>`, with the ID from `gh run list --workflow deploy-supabase.yml` |
