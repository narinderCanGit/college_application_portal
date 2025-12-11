import React from 'react'

export default function Step3Review({ data }: { data: any }) {
  return (
    <div>
      <h3>Review</h3>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Files:</strong></p>
      <ul>
        {data.files?.map((f: File, i: number) => <li key={i}>{f.name}</li>)}
      </ul>
    </div>
  )
}
