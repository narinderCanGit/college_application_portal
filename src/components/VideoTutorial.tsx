import React from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'

export default function VideoTutorial({ videoId = 'default-video', onProgress }: { videoId?: string; onProgress?: (pct: number) => void }) {
  // notes persisted per video id
  const [notes, setNotes] = useLocalStorage<string>(`video:notes:${videoId}`, '')
  const [progress, setProgress] = React.useState<number>(0)
  const saveTimer = React.useRef<number | null>(null)

  function onTime(e: React.SyntheticEvent<HTMLVideoElement>) {
    const v = e.currentTarget
    const pct = Math.round((v.currentTime / Math.max(1, v.duration)) * 100)
    setProgress(pct)
    if (onProgress) onProgress(pct)
  }

  // autosave with small debounce
  React.useEffect(() => {
    if (saveTimer.current) {
      window.clearTimeout(saveTimer.current)
    }
    // schedule save after 700ms
    saveTimer.current = window.setTimeout(() => {
      // already persisted by useLocalStorage; this effect ensures we can trigger other side-effects
      // e.g., analytics or parent callbacks in future
    }, 700)
    return () => {
      if (saveTimer.current) {
        window.clearTimeout(saveTimer.current)
      }
    }
  }, [notes])

  const transcript = `1. Introduction to the application portal.\n2. Filling personal details.\n3. Uploading transcripts (PDF only).\n4. Submitting and previewing.`

  return (
    <section className="p-4 card rounded shadow" aria-labelledby="tutorial-heading">
      <h3 id="tutorial-heading">Video Tutorial</h3>
      <div className="md:flex gap-4">
        <div className="flex-1">
          <video controls onTimeUpdate={onTime} className="w-full card" data-testid="tutorial-video">
            <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="mt-2">Watched: {progress}%</div>
          <div className="mt-2">
            <h4 className="font-semibold">Transcript</h4>
            <pre className="whitespace-pre-wrap text-sm card-muted p-2 rounded">{transcript}</pre>
          </div>
        </div>

        <aside className="w-64">
          <h4 className="font-semibold">Notes</h4>
          <textarea
            aria-label="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full h-40 p-2 border rounded input"
          />
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => {
                // notes already stored by useLocalStorage hook; force a tiny visual confirmation
                alert('Notes saved locally')
              }}
              className="px-3 py-1 border rounded"
            >
              Save Notes
            </button>
            <button
              onClick={() => {
                setNotes('')
              }}
              className="px-3 py-1 border rounded"
            >
              Clear
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
}
