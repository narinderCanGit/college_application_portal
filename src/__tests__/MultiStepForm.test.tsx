import { render, screen } from '@testing-library/react'
import MultiStepForm from '../components/MultiStepForm/MultiStepForm'

test('renders application form heading', () => {
  render(<MultiStepForm onSaveDraft={() => {}} />)
  expect(screen.getByText(/Application Form/i)).toBeInTheDocument()
})
