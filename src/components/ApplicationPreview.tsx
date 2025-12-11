import React from 'react'

export default function ApplicationPreview({ data }: { data: any }) {
  return (
    <section className="p-4 card rounded shadow">
      <h3>Application Preview</h3>
      <div className="mt-2">
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Files:</strong></p>
        <ul>
          {data.files?.map((f: File, i: number) => <li key={i}>{f.name}</li>)}
        </ul>
      </div>
    </section>
  )
}
