import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Step1Profile from '../components/MultiStepForm/Step1Profile'
import { vi } from 'vitest'

test('shows validation errors and notifies parent about validity', async () => {
  const onChange = vi.fn()
  render(<Step1Profile data={{ name: '', email: '' }} onChange={onChange} />)

  const nameInput = screen.getByLabelText(/full name/i) as HTMLInputElement
  const emailInput = screen.getByLabelText(/email/i) as HTMLInputElement

  fireEvent.blur(nameInput)
  fireEvent.blur(emailInput)

  await waitFor(() => {
    expect(screen.getByText(/name is required/i)).toBeInTheDocument()
    expect(onChange).toHaveBeenCalled()
  })

  fireEvent.change(nameInput, { target: { value: 'Alice' } })
  fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
  fireEvent.blur(emailInput)

  expect(screen.getByText(/please provide a valid email/i)).toBeInTheDocument()

  fireEvent.change(emailInput, { target: { value: 'alice@example.com' } })

  await waitFor(() => {
    expect(onChange).toHaveBeenCalled()
  })
})
