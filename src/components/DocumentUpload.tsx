import React from 'react'

export default function DocumentUpload({ onFiles }: { onFiles: (f: File[]) => void }) {
  function handle(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) return
    const arr = Array.from(e.target.files).filter((f) => f.type === 'application/pdf')
    onFiles(arr)
  }
  return (
    <div>
      <label className="block mb-2">Upload transcripts/certificates (PDF only)</label>
      {/* Use the input class so background follows theme */}
      <input
        aria-label="upload PDFs"
        type="file"
        accept="application/pdf"
        multiple
        onChange={handle}
        className="input"
      />
      <p className="text-sm mt-1">Only PDF files accepted.</p>
    </div>
  )
}
