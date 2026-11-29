import React, { useEffect, useRef, useState } from 'react'

const suggestedQuestions = [
  "What's Karan's experience?",
  'What technologies does he use?',
  'Tell me about WebPulse',
  'How can I contact Karan?',
]

const maxHistory = 6

function ChatIcon({ type }) {
  if (type === 'close') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    )
  }

  if (type === 'send') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21 3-7.2 18-3.7-7.1L3 10.2 21 3Z" />
        <path d="M10.1 13.9 15 9" />
      </svg>
    )
  }

  if (type === 'mic') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="3" width="6" height="12" rx="3" />
        <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8" />
      </svg>
    )
  }

  if (type === 'stop') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5h-6l-5 4v-4.3A2.5 2.5 0 0 1 4 13.5v-8Z" />
      <path d="M8 8h8M8 12h5" />
    </svg>
  )
}

export default function VoiceChat() {
  const [recognitionSupported] = useState(
    () => typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
  )
  const [speechSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  )
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState('idle')
  const [speakAnswers, setSpeakAnswers] = useState(true)
  const [error, setError] = useState('')
  const isOpenRef = useRef(isOpen)
  const launcherRef = useRef(null)
  const panelRef = useRef(null)
  const inputRef = useRef(null)
  const messageListRef = useRef(null)
  const wasOpenRef = useRef(false)
  const recognitionRef = useRef(null)
  const utteranceRef = useRef(null)
  const speakAnswersRef = useRef(speakAnswers)
  isOpenRef.current = isOpen

  useEffect(() => {
    speakAnswersRef.current = speakAnswers
  }, [speakAnswers])

  useEffect(() => {
    if (isOpen) return

    recognitionRef.current?.abort()
    recognitionRef.current = null
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    utteranceRef.current = null
    setVoiceStatus('idle')
  }, [isOpen])

  useEffect(() => () => {
    recognitionRef.current?.abort()
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    wasOpenRef.current = true
    inputRef.current?.focus()

    function handlePanelKeys(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const focusable = panelRef.current.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', handlePanelKeys)
    return () => document.removeEventListener('keydown', handlePanelKeys)
  }, [isOpen])

  useEffect(() => {
    if (isOpen && !isLoading) inputRef.current?.focus()
    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false
      launcherRef.current?.focus()
    }
  }, [isOpen, isLoading])

  useEffect(() => {
    const list = messageListRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages, isLoading])

  function closePanel() {
    recognitionRef.current?.abort()
    recognitionRef.current = null
    if (window.speechSynthesis) window.speechSynthesis.cancel()
    utteranceRef.current = null
    setVoiceStatus('idle')
    setIsOpen(false)
  }

  function stopSpeaking() {
    if (window.speechSynthesis) window.speechSynthesis.cancel()
    utteranceRef.current = null
    setVoiceStatus('idle')
  }

  function startListening() {
    if (!recognitionSupported || isLoading || voiceStatus === 'listening') {
      recognitionRef.current?.stop()
      return
    }

    stopSpeaking()
    setError('')
    setInput('')
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new Recognition()
    recognition.lang = 'en-IN'
    recognition.continuous = false
    recognition.interimResults = true
    recognitionRef.current = recognition
    setVoiceStatus('listening')

    recognition.onresult = (event) => {
      let transcript = ''
      let finalTranscript = ''

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index]
        transcript += result[0].transcript
        if (result.isFinal) finalTranscript += result[0].transcript
      }

      if (transcript) setInput(transcript.trim())
      if (finalTranscript.trim()) {
        const spokenQuestion = finalTranscript.trim()
        recognitionRef.current = null
        setVoiceStatus('thinking')
        sendMessage(null, spokenQuestion)
      }
    }

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setError('Microphone access was denied. Allow microphone access in your browser settings, or type your question instead.')
      } else if (event.error === 'audio-capture') {
        setError('No microphone was found. Connect a microphone or type your question instead.')
      } else if (event.error === 'no-speech') {
        setError('No speech was detected. Try again, or type your question instead.')
      } else if (event.error !== 'aborted') {
        setError('Speech recognition is unavailable right now. You can still type your question.')
      }
      recognitionRef.current = null
      setVoiceStatus('idle')
    }

    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null
      setVoiceStatus((current) => current === 'listening' ? 'idle' : current)
    }

    try {
      recognition.start()
    } catch {
      recognitionRef.current = null
      setVoiceStatus('idle')
      setError('Could not start the microphone. Please try again or type your question.')
    }
  }

  function speakAnswer(text) {
    if (!speakAnswersRef.current || !speechSupported || !isOpenRef.current) {
      setVoiceStatus('idle')
      return
    }

    const utterance = new window.SpeechSynthesisUtterance(text)
    utterance.lang = 'en-IN'
    utterance.onstart = () => setVoiceStatus('speaking')
    utterance.onend = () => {
      utteranceRef.current = null
      setVoiceStatus('idle')
    }
    utterance.onerror = () => {
      utteranceRef.current = null
      setVoiceStatus('idle')
    }
    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  async function sendMessage(event, suggestedText) {
    event?.preventDefault()
    const content = (suggestedText ?? input).trim()
    if (!content || content.length > 500 || isLoading) return

    const nextMessages = [...messages, { role: 'user', content }].slice(-maxHistory)
    setMessages(nextMessages)
    setInput('')
    setError('')
    setIsLoading(true)
    setVoiceStatus('thinking')

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })
      let payload
      try {
        payload = await response.json()
      } catch {
        throw new Error('The chat service returned an invalid response. Please try again.')
      }

      if (!response.ok) {
        throw new Error(payload.error || 'The chat could not respond. Please try again.')
      }
      if (typeof payload.reply !== 'string' || !payload.reply.trim()) {
        throw new Error('The chat returned an empty response. Please try again.')
      }

      const reply = payload.reply.trim()
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: reply },
      ].slice(-maxHistory))
      speakAnswer(reply)
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? 'Could not reach the chat service. Please check your connection and try again.'
          : requestError.message,
      )
    } finally {
      setIsLoading(false)
      setVoiceStatus((current) => current === 'thinking' ? 'idle' : current)
      inputRef.current?.focus()
    }
  }

  return (
    <>
      {isOpen && (
        <div
          className="voice-chat-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePanel()
          }}
        />
      )}

      <button
        ref={launcherRef}
        className={`voice-chat-launcher${isOpen ? ' is-hidden' : ''}`}
        type="button"
        aria-label="Open chat with Karan's AI assistant"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <ChatIcon />
        <span className="voice-chat-launcher-label">Ask about Karan</span>
      </button>

      {isOpen && (
        <section
          ref={panelRef}
          className="voice-chat-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-chat-title"
        >
          <header className="voice-chat-header">
            <div className="voice-chat-heading">
              <span className="voice-chat-status-dot" aria-hidden="true" />
              <div>
                <h2 id="voice-chat-title">Ask about Karan</h2>
                <p>Resume-based answers</p>
              </div>
            </div>
            <button
              className="voice-chat-close"
              type="button"
              aria-label="Close chat"
              onClick={closePanel}
            >
              <ChatIcon type="close" />
            </button>
          </header>
          <div className={`voice-chat-state voice-chat-state-${voiceStatus}`} role="status" aria-live="polite">
            <span className="voice-chat-state-indicator" aria-hidden="true" />
            {voiceStatus === 'listening' && 'Listening — speak your question'}
            {voiceStatus === 'thinking' && 'Preparing your answer'}
            {voiceStatus === 'speaking' && 'Speaking answer'}
            {voiceStatus === 'idle' && 'Ready for your question'}
          </div>

          <div
            ref={messageListRef}
            className="voice-chat-messages"
            role="log"
            aria-label="Conversation"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.length === 0 ? (
              <div className="voice-chat-welcome">
                <img
                  className="voice-chat-welcome-avatar"
                  src="/avatar.jpg"
                  alt=""
                  width="46"
                  height="46"
                />
                <p>Ask me about Karan's experience, skills, projects, or education.</p>
                <div className="voice-chat-suggestions" aria-label="Suggested questions">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      disabled={isLoading}
                      onClick={() => sendMessage(null, question)}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  className={`voice-chat-message voice-chat-message-${message.role}`}
                  key={`${message.role}-${index}`}
                >
                  <span className="voice-chat-message-label">
                    {message.role === 'user' ? 'You' : (
                      <>
                        <img className="voice-chat-message-avatar" src="/avatar.jpg" alt="" width="20" height="20" />
                        Karan’s AI
                      </>
                    )}
                  </span>
                  <p>{message.content}</p>
                </div>
              ))
            )}
            {isLoading && (
              <div className="voice-chat-thinking" role="status">
                <span className="voice-chat-message-label">
                  <img className="voice-chat-message-avatar" src="/avatar.jpg" alt="" width="20" height="20" />
                  Karan’s AI
                </span>
                <span className="voice-chat-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="sr-only">Preparing an answer</span>
              </div>
            )}
          </div>

          {error && <p className="voice-chat-error" role="alert">{error}</p>}

          <form className="voice-chat-form" onSubmit={(event) => sendMessage(event)}>
            <label className="sr-only" htmlFor="voice-chat-input">Your message</label>
            <input
              ref={inputRef}
              id="voice-chat-input"
              type="text"
              value={input}
              maxLength={500}
              autoComplete="off"
              placeholder="Ask a question..."
              onChange={(event) => setInput(event.target.value)}
              disabled={isLoading}
            />
            {recognitionSupported && (
              <button
                className={`voice-chat-mic${voiceStatus === 'listening' ? ' is-listening' : ''}`}
                type="button"
                aria-label={voiceStatus === 'listening' ? 'Stop listening' : 'Ask using your voice'}
                aria-pressed={voiceStatus === 'listening'}
                disabled={isLoading}
                onClick={startListening}
              >
                <ChatIcon type="mic" />
              </button>
            )}
            {voiceStatus === 'speaking' && (
              <button
                className="voice-chat-stop"
                type="button"
                aria-label="Stop speaking"
                onClick={stopSpeaking}
              >
                <ChatIcon type="stop" />
              </button>
            )}
            <button
              className="voice-chat-send"
              type="submit"
              aria-label="Send message"
              disabled={isLoading || !input.trim()}
            >
              <ChatIcon type="send" />
            </button>
          </form>
          <div className="voice-chat-options">
            {speechSupported && (
              <label className="voice-chat-speak-toggle">
                <input
                  type="checkbox"
                  checked={speakAnswers}
                  onChange={(event) => {
                    setSpeakAnswers(event.target.checked)
                    if (!event.target.checked) stopSpeaking()
                  }}
                />
                <span>Speak answers</span>
              </label>
            )}
            {!recognitionSupported && (
              <span className="voice-chat-voice-note">Voice input isn't supported here. You can still type.</span>
            )}
            <p className="voice-chat-footnote">Answers are based on Karan's resume.</p>
          </div>
        </section>
      )}
    </>
  )
}
