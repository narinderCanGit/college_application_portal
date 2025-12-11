// src/setupTests.ts
import '@testing-library/jest-dom'

// Simple global fetch shim for tests that call fetch with relative paths.
// Vitest/jsdom/node fetch may not accept relative URLs, so we add a tiny fallback
// that will resolve to http://localhost during test runs if a relative path is used.
if (typeof globalThis.fetch === 'undefined') {
  // no-op, vitest provides fetch in jsdom, but keep guard
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  globalThis.fetch = (() => Promise.reject(new Error('fetch not implemented'))) as any
}

// If fetch receives a relative URL in Node (during unit tests), throw will be caught in component
// logic. No need to polyfill real networking here — tests should mock network calls where required.
