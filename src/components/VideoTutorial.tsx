import React from 'react'

export default function VideoTutorial() {
  const [progress, setProgress] = React.useState(0)
  const [notes, setNotes] = React.useState('')

  function onTime(e: React.SyntheticEvent<HTMLVideoElement>) {
    const v = e.currentTarget
    const pct = Math.round((v.currentTime / Math.max(1, v.duration)) * 100)
    setProgress(pct)
  }

  const transcript = `1. Introduction to the application portal.\n2. Filling personal details.\n3. Uploading transcripts (PDF only).\n4. Submitting and previewing.`

  return (
    <section className="p-4 card rounded shadow">
      <h3>Video Tutorial</h3>
      <div className="md:flex gap-4">
        <div className="flex-1">
          <video controls onTimeUpdate={onTime} className="w-full card">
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
          <textarea aria-label="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full h-40 p-2 border rounded input" />
        </aside>
      </div>
    </section>
  )
}
