# Changing Settings

## Overview

Use when sign-in, addresses, emails, or a secret is added or changed. A changed config comes out, with the values that differ online in their own block.

## Guidelines

### Where a setting goes

Every setting is in the config, never only in Supabase's dashboard: the next release overwrites what the config also names.

| Value | Place |
| --- | --- |
| The same everywhere | The setting itself |
| Different online | The setting holds the local value. `remotes.production` holds the online one |
| Secret | `env(NAME)`, per **Secrets** |

The release sends every setting the config names, also the local ones that `supabase init` wrote. These therefore always need an online value:

| Setting | Online value |
| --- | --- |
| `auth.site_url`, `auth.additional_redirect_urls` | The addresses of the released apps. Otherwise the links in emails lead to the local address. Keep every address the project already has |
| `auth.email.enable_confirmations`, `auth.minimum_password_length` | What the requirements say |
| `auth.email.smtp`, `auth.rate_limit.email_sent` | A [mail server of our own](https://supabase.com/docs/guides/auth/auth-smtp.md). Supabase's own one sends only to the project's team |

### Sign-in

| Part | Official docs | Our way |
| --- | --- | --- |
| Google, Apple and others | [Google](https://supabase.com/docs/guides/auth/social-login/auth-google.md); the others are beside it | `auth.external.<provider>`, with its secret as `env(NAME)` |
| Where people land after sign-in | [Redirect addresses](https://supabase.com/docs/guides/auth/redirect-urls.md) | `auth.additional_redirect_urls`, for web and for the scheme of a phone app |
| Texts of emails | [Email templates](https://supabase.com/docs/guides/local-development/customizing-email-templates.md) | Files in `supabase/templates/`, named in the config |

### Secrets

1. Write `env(NAME)` in the config, and the local value in `.env.local`.
2. Make the changes under [supabase-app-contract.md](./supabase-app-contract.md) → **What the release must know**.
3. Tell the user to set the online value in GitHub, and where that value comes from. For a service, that is a production key with the narrowest access that works. For one we make up, such as an encryption key, it is 32 or more random characters, also kept in their password manager, because GitHub never shows it again.

A secret that only local work needs stays out of the config, because the release asks for every name in it.

## Examples

```jsonc
"remotes": {
  "production": {
    "project_id": "abcdefghijklmnopqrst",
    "auth": {
      "site_url": "https://app.example.com",
      "additional_redirect_urls": ["https://app.example.com/**", "example-app://**"],
      "minimum_password_length": 15,
      "rate_limit": { "email_sent": 100 },
      "email": {
        "enable_confirmations": true,
        "smtp": {
          "enabled": true,
          "host": "smtp.example.com",
          "port": 587,
          "user": "apikey",
          "pass": "env(SMTP_PASS)",
          "admin_email": "hello@example.com",
          "sender_name": "Example"
        }
      }
    }
  }
}
```

## Check

- `supabase config validate` passes.
- Once the project is online, `supabase config diff --remote=<ref>` shows only the changes that were asked for.
- Every `env(NAME)` in the config is in `deploy-supabase.yml`, when that file exists.
