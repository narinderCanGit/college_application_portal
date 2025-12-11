import React from 'react'

export default function Header({ onToggleDark, dark }: { onToggleDark: () => void; dark: boolean }) {
  return (
    <header className="p-4 flex items-center justify-between container">
      <h1 className="text-xl font-semibold">College Application Portal</h1>
      <div className="flex items-center gap-3">
        <button
          aria-pressed={dark}
          onClick={onToggleDark}
          className="px-3 py-1 rounded-md border"
        >
          {dark ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>
    </header>
  )
}
