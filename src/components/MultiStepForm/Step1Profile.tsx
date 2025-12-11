import React from 'react'

type Props = {
  data: { name?: string; email?: string; valid?: boolean }
  onChange: (p: Partial<{ name: string; email: string; valid?: boolean }>) => void
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Step1Profile({ data, onChange }: Props) {
  const [touched, setTouched] = React.useState({ name: false, email: false })

  const nameError = touched.name && !data.name ? 'Name is required.' : ''
  const emailError =
    touched.email && (!data.email || !emailRegex.test(data.email)) ? 'Please provide a valid email.' : ''

  React.useEffect(() => {
    const valid = !!(data.name && data.email && emailRegex.test(data.email))
    onChange({ valid } as any)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.name, data.email])

  return (
    <div className="space-y-3">
      <label className="block">
        Full name
        <input
          aria-label="full name"
          value={data.name || ''}
          onChange={(e) => onChange({ name: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
          className={`block mt-1 p-2 border rounded w-full input ${nameError ? 'border-red-500' : ''}`}
        />
      </label>
      {nameError && <div role="alert" className="text-sm text-red-600">{nameError}</div>}

      <label className="block">
        Email
        <input
          aria-label="email"
          value={data.email || ''}
          onChange={(e) => onChange({ email: e.target.value })}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          className={`block mt-1 p-2 border rounded w-full input ${emailError ? 'border-red-500' : ''}`}
        />
      </label>
      {emailError && <div role="alert" className="text-sm text-red-600">{emailError}</div>}
    </div>
  )
}
