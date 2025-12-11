import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ChatAI from '../components/ChatAI'
import { vi } from 'vitest'

// Mock askAI to return predictable content
vi.mock('../services/fakeAI', async () => {
  return {
    askAI: vi.fn().mockResolvedValue('**Mocked answer**\n\nThis is a test.')
  }
})

test('sends message and displays ai response (fallback path)', async () => {
  render(<ChatAI />)

  const input = screen.getByLabelText(/message input/i)
  const sendBtn = screen.getByRole('button', { name: /send/i })

  fireEvent.change(input, { target: { value: 'Hello AI' } })
  fireEvent.click(sendBtn)

  // While waiting, loading indicator should show (AI is typing...)
  await waitFor(() => expect(screen.getByText(/ai is typing/i)).toBeInTheDocument())

  // After mock resolves, the mocked answer should appear (rendered as markdown)
  await waitFor(() => {
    expect(screen.getByText(/Mocked answer/i)).toBeInTheDocument()
    expect(screen.getByText(/This is a test/i)).toBeInTheDocument()
  })
})
