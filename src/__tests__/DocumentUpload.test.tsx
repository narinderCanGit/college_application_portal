import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import DocumentUpload from '../components/DocumentUpload'
import { vi } from 'vitest'

test('filters non-pdf files and returns only pdf files', () => {
  const fn = vi.fn()
  render(<DocumentUpload onFiles={fn} />)

  const input = screen.getByLabelText(/upload pdfs/i) as HTMLInputElement

  const pdf = new File(['%PDF-1.4'], 'transcript.pdf', { type: 'application/pdf' })
  const png = new File(['data'], 'photo.png', { type: 'image/png' })

  fireEvent.change(input, { target: { files: [pdf, png] } })

  expect(fn).toHaveBeenCalledTimes(1)
  const calledWith = fn.mock.calls[0][0] as File[]
  expect(calledWith.length).toBe(1)
  expect(calledWith[0].name).toBe('transcript.pdf')
})
