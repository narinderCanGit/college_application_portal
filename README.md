# College Application Portal

A React + TypeScript + Tailwind proof-of-concept for a college application portal with an integrated AI assistant.

## Features implemented
- Multi-step application form with progress bar and validation on fields
- PDF-only document upload
- Profile completeness indicator
- Chat interface with mock AI (supports markdown rendering)
- Typing indicator while AI responds
- Message history saved to localStorage
- Video tutorial player placeholder + transcript + note-taking
- Dark / Light mode toggle
- Save draft to localStorage
- Application preview
- Search/filter chat history
- Accessibility considerations (aria labels, keyboard focusable inputs)

## Extra credit (notes)
- Basic accessibility implemented; further audits recommended.
- Unit tests using Vitest + Testing Library (simple test included).

## Run locally

```bash
npm install
npm run dev
# open http://localhost:5173
```

## Project structure
See file tree in the repository root. Each component folder contains small components and hooks.

## Tests

```bash
npm test
```

## Notes
- The AI is mocked in `src/services/fakeAI.ts`.
- File uploads are not sent to a backend — this is a frontend scaffold.