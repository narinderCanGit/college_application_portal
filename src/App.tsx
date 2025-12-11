import React from 'react'
import Header from './components/Header'
import MultiStepForm from './components/MultiStepForm/MultiStepForm'
import ChatAI from './components/ChatAI'
import VideoTutorial from './components/VideoTutorial'
import ApplicationPreview from './components/ApplicationPreview'
import ProfileCompleteness from './components/ProfileCompleteness'
import { useLocalStorage } from './hooks/useLocalStorage'

export default function App() {
  const [dark, setDark] = useLocalStorage('ui:dark', false)
  const [draft, setDraft] = useLocalStorage('app:draft', null)
  const [showPreview, setShowPreview] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', !!dark)
  }, [dark])

  function handleSaveDraft(data: any) {
    setDraft(data)
    alert('Draft saved locally')
  }

  return (
    <div>
      <Header onToggleDark={() => setDark((d: any) => !d)} dark={!!dark} />
      <main className="container grid md:grid-cols-3 gap-4 mt-4">
        <div className="md:col-span-2 space-y-4">
          <MultiStepForm onSaveDraft={handleSaveDraft} />
          <VideoTutorial />
        </div>

        <aside className="space-y-4">
          <ProfileCompleteness percent={draft ? 80 : 40} />
          <ChatAI />
          <button onClick={() => setShowPreview((s) => !s)} className="w-full py-2 border rounded">{showPreview ? 'Hide' : 'Show'} Preview</button>
          {showPreview && <ApplicationPreview data={draft ?? { name: 'N/A', email: 'N/A', files: [] }} />}
        </aside>
      </main>
    </div>
  )
}
