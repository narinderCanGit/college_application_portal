import React from 'react'
import { useMultiStepForm } from '@/hooks/useMultiStepForm'
import Step1Profile from './Step1Profile'
import Step2Documents from './Step2Documents'
import Step3Review from './Step3Review'

export default function MultiStepForm({ onSaveDraft }: { onSaveDraft: (data: any) => void }) {
  const total = 3
  const { step, next, prev } = useMultiStepForm(total)
  const [data, setData] = React.useState({ name: '', email: '', files: [] as File[], valid: false })
  const [error, setError] = React.useState('')

  const percent = Math.round(((data.name ? 33 : 0) + (data.email ? 33 : 0) + (data.files.length ? 34 : 0)))

  function update(partial: Partial<typeof data>) {
    setData((d) => ({ ...d, ...partial }))
    setError('')
  }

  function handleNext() {
    // if on first step, check validation
    if (step === 0) {
      if (!data.name || !data.email || !(data as any).valid) {
        setError('Please fill in a valid name and email before continuing.')
        return
      }
    }
    next()
  }

  return (
    <section className="p-4 card rounded-md shadow container">
      <div className="flex items-center justify-between">
        <h2 className="text-lg">Application Form</h2>
        <div>Step {step + 1} / {total}</div>
      </div>

      <div className="my-3">
        <div className="w-full bg-gray-200 h-2 rounded">
          <div className="h-2 rounded" style={{ width: `${(step + 1) / total * 100}%`, background: 'linear-gradient(90deg,#06b6d4,#4f46e5)' }} />
        </div>
      </div>

      <div>
        {step === 0 && <Step1Profile data={data} onChange={(p) => update(p as any)} />}
        {step === 1 && <Step2Documents data={data} onChange={(p) => update(p as any)} />}
        {step === 2 && <Step3Review data={data} />}
      </div>

      {error && <div role="alert" className="mt-3 text-sm text-red-600">{error}</div>}

      <div className="mt-4 flex gap-2">
        <button onClick={prev} disabled={step === 0} className="px-3 py-1 border rounded">Back</button>
        {step < total - 1 ? (
          <button onClick={handleNext} className="px-3 py-1 bg-indigo-600 text-white rounded">Next</button>
        ) : (
          <button
            onClick={() => alert('Application submitted! (mock)')}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            Submit
          </button>
        )}
        <button onClick={() => onSaveDraft(data)} className="px-3 py-1 border rounded">Save Draft</button>
      </div>

      <div className="mt-4">
        <p className="text-sm">Profile completeness: {percent}%</p>
      </div>
    </section>
  )
}
