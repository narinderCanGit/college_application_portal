import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import MultiStepForm from '../components/MultiStepForm/MultiStepForm'

test('blocks next when name/email invalid and proceeds when valid', async () => {
  render(<MultiStepForm onSaveDraft={() => {}} />)

  // Step 1 should show name/email inputs
  expect(screen.getByText(/application form/i)).toBeInTheDocument()
  const nextButton = screen.getByRole('button', { name: /next/i })

  // Click next with empty inputs, expect error message
  fireEvent.click(nextButton)
  await waitFor(() => {
    expect(screen.getByText(/please fill in a valid name and email/i)).toBeInTheDocument()
  })

  // Fill name and email
  const nameInput = screen.getByLabelText(/full name/i)
  const emailInput = screen.getByLabelText(/email/i)
  fireEvent.change(nameInput, { target: { value: 'Narinder' } })
  fireEvent.change(emailInput, { target: { value: 'narinder@example.com' } })

  // Click next again, should proceed to step 2 (Upload)
  fireEvent.click(nextButton)
  await waitFor(() => {
    expect(screen.getByText(/upload transcripts\/certificates/i)).toBeInTheDocument()
  })
})
