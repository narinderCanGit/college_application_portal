import React from 'react'
import { Message } from '../types'
import { askAI } from '../services/fakeAI'
import { marked } from 'marked'

export default function ChatAI() {
  const [messages, setMessages] = React.useState<Message[]>(() => {
    const raw = localStorage.getItem('chat_history')
    return raw ? JSON.parse(raw) : []
  })
  const [input, setInput] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [filter, setFilter] = React.useState('')

  React.useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages))
  }, [messages])

  async function send() {
    if (!input.trim()) return
    const studentMsg: Message = { id: String(Date.now()), user: 'student', text: input, time: new Date().toISOString() }
    setMessages((m) => [...m, studentMsg])
    setInput('')
    setLoading(true)

    // Try server proxy first, fallback to local mock
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: studentMsg.text }),
      })
      if (res.ok) {
        const data = await res.json()
        const aiMsg: Message = { id: String(Date.now() + 1), user: 'ai', text: data.text || 'No answer', time: new Date().toISOString() }
        setMessages((m) => [...m, aiMsg])
        setLoading(false)
        return
      } else {
        // fall through to fallback
        console.warn('Server returned non-OK, falling back to local AI')
      }
    } catch (err) {
      console.warn('Server proxy unavailable, falling back to local AI', err)
    }

    try {
      const aiText = await askAI(studentMsg.text)
      const aiMsg: Message = { id: String(Date.now() + 2), user: 'ai', text: aiText, time: new Date().toISOString() }
      setMessages((m) => [...m, aiMsg])
    } catch (err) {
      const errMsg: Message = { id: String(Date.now() + 3), user: 'ai', text: 'Error: could not get AI response.', time: new Date().toISOString() }
      setMessages((m) => [...m, errMsg])
    } finally {
      setLoading(false)
    }
  }

  const visible = messages.filter((m) => m.text.toLowerCase().includes(filter.toLowerCase()))

  return (
    <aside className="p-4 card rounded shadow">
      <div className="flex items-center justify-between">
        <h3>AI Assistant</h3>
        <input
          aria-label="search chat"
          placeholder="Search chat"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-2 py-1 border rounded input"
        />
      </div>

      <div role="log" aria-live="polite" className="mt-3 max-h-64 overflow-y-auto space-y-3 card-scroll p-2">
        {visible.map((m) => (
          <div key={m.id} className={m.user === 'ai' ? 'card-muted p-2 rounded' : 'text-right'}>
            <div dangerouslySetInnerHTML={{ __html: marked.parse(m.text) }} />
            <div className="text-xs opacity-60">{new Date(m.time).toLocaleString()}</div>
          </div>
        ))}
        {loading && <div className="italic">AI is typing...</div>}
      </div>

      <div className="mt-3 flex gap-2">
        <input aria-label="message input" value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 p-2 border rounded input" />
        <button onClick={send} className="px-3 py-1 bg-indigo-600 text-white rounded">Send</button>
      </div>
    </aside>
  )
}
