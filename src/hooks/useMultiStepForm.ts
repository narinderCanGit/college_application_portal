import { useState } from 'react'

export function useMultiStepForm(totalSteps: number) {
  const [step, setStep] = useState(0)
  function next() { setStep((s) => Math.min(totalSteps - 1, s + 1)) }
  function prev() { setStep((s) => Math.max(0, s - 1)) }
  function goto(i: number) { setStep(Math.max(0, Math.min(totalSteps - 1, i))) }
  return { step, next, prev, goto }
}
