# ADK-BLAST (ADK Industrial Portal)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Tech Stack
- React + TypeScript + Vite

## Form Setup
- The homepage inquiry form posts to `/api/contact`, which sends the email over SMTP from a mailbox you own.
- Set `SMTP_USER`, `SMTP_PASSWORD` and `CONTACT_TO_EMAIL` in the Vercel project's environment variables, then redeploy.
- Gmail is the default. `SMTP_PASSWORD` must be a Google app password, not the account password.
- For another provider, also set `SMTP_HOST` and, if it is not 465, `SMTP_PORT`.
- Attachments are limited to 4 MB because Vercel rejects request bodies over 4.5 MB.

---
Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)
