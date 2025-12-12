import React from 'react'

type Data = {
  name?: string
  email?: string
  files?: any[]
  videoProgress?: number
  notes?: string
}

export default function ProfileCompleteness({ data }: { data?: Data }) {
  const name = data?.name || ''
  const email = data?.email || ''
  const filesCount = data?.files?.length || 0
  const videoProgress = Math.max(0, Math.min(100, data?.videoProgress ?? 0))
  const notes = (data?.notes || '').trim()

  // weights
  const W_NAME = 25
  const W_EMAIL = 25
  const W_FILES = 30
  const W_VIDEO = 10
  const W_NOTES = 10

  // compute fractional contributions
  const namePart = name ? W_NAME : 0
  const emailPart = email ? W_EMAIL : 0
  const filesPart = filesCount > 0 ? W_FILES : 0
  // proportional video contribution (0..W_VIDEO)
  const videoPart = (videoProgress / 100) * W_VIDEO
  const notesPart = notes ? W_NOTES : 0

  // sum as float, round once
  let sum = namePart + emailPart + filesPart + videoPart + notesPart
  let percent = Math.round(sum)

  // Guarantee exact 100 if all required pieces are fully done
  const allDone =
    !!name &&
    !!email &&
    filesCount > 0 &&
    videoProgress >= 100

  if (allDone) percent = 100

  percent = Math.max(0, Math.min(100, percent))

  return (
    <div aria-live="polite">
      <div className="w-full bg-gray-200 h-3 rounded">
        <div
          className="h-3 rounded"
          style={{ width: `${percent}%`, background: 'linear-gradient(90deg,#4f46e5,#06b6d4)' }}
        />
      </div>

      <div className="mt-2 text-sm">
        <strong>{percent}%</strong> complete
      </div>

      <ul className="mt-2 text-xs text-muted">
        <li>Name: {name ? '✓' : '—'}</li>
        <li>Email: {email ? '✓' : '—'}</li>
        <li>Files: {filesCount > 0 ? `${filesCount} uploaded ✓` : '—'}</li>
        <li>Video: {videoProgress}% watched</li>
      </ul>
    </div>
  )
}
