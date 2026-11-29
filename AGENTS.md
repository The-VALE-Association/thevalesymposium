# Rules for people and AI agents in this repo

This repo follows **The VALE handbook**: https://github.com/The-VALE-Association/handbook. Read it before larger changes.

## Hard rules

1. **No personal data in this repo**, on any branch, even temporarily. That covers names together with contact details, personal email addresses, phone numbers, ID numbers, bank or card numbers, addresses, photos of people, anything from applications, registrations or forms, and raw exports (CSV, Excel, JSON dumps). Personal data lives in **Supabase**. Pages that show people load them from Supabase; they don't hardcode them.
2. **No secrets in code.** Use GitHub secrets or the hosting provider's environment variables. Never commit `.env`.
3. **Pushing straight to `main` is fine.** The checks run after every push. If one goes red, fix it right away. For bigger or riskier changes (anything touching data), open a pull request first so Claude reviews it. Never force-push to `main`, and never disable or skip the checks.
4. **To move data between sessions or agents**, use a local folder or Google Drive, never this repo. Ask a human first.
5. **When unsure, stop and ask a human.**

## Before you open a pull request

- Run `python3 scripts/pii_check.py` if the script is in the repo. The same check runs automatically on the pull request.
- Say in the description what changed and how you checked it.
