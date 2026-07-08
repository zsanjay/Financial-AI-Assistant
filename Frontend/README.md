# Financial AI Assistant

Next.js starter for an AI KYC / financial assistant UI.

## What it does

- Uses the session id `019f360b-2201-7d51-86e7-924bcb5c2028`
- Persists the conversation locally in `localStorage`
- Restores the transcript after refresh
- Includes five starter screens:
  - Login
  - Dashboard
  - Upload documents
  - KYC verification result
  - AI chat assistant
- Uses a shadcn-style local component set, `react-dropzone`, and a chat surface ready for assistant-ui or the Vercel AI SDK

## Run locally

```bash
npm install
npm run dev
```

## Notes

The current implementation remembers conversations in the browser for this session id.
If you want cross-device memory or server-backed chat history, we can add Spring Boot APIs and persistent storage next.
