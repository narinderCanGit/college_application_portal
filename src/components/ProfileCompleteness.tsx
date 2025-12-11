import React from 'react'

export default function ProfileCompleteness({ percent }: { percent: number }) {
  return (
    <div aria-live="polite">
      <div className="w-full bg-gray-200 h-3 rounded">
        <div
          className="h-3 rounded"
          style={{ width: `${percent}%`, background: 'linear-gradient(90deg,#4f46e5,#06b6d4)' }}
        />
      </div>
      <p className="text-sm mt-1">Profile completeness: {percent}%</p>
    </div>
  )
}
