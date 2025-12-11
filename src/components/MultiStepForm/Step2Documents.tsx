import React from 'react'
import DocumentUpload from '@/components/DocumentUpload'

export default function Step2Documents({ data, onChange }: { data: any; onChange: (p: any) => void }) {
  function handleFiles(files: File[]) {
    onChange({ files })
  }
  return (
    <div className="space-y-3">
      <DocumentUpload onFiles={handleFiles} />
      <div>
        <h4 className="text-sm">Uploaded:</h4>
        <ul>
          {data.files?.map((f: File, i: number) => (
            <li key={i}>{f.name}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
