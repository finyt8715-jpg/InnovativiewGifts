import React, {useEffect, useRef, useState} from 'react'

export default function GiftDialog({gift, close}) {
  const dialog = useRef(null)
  const [seconds, setSeconds] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  useEffect(() => { dialog.current.showModal() }, [])
  useEffect(() => {
    if (seconds === null) return
    if (seconds === 0) {
      window.location.assign('https://app.keka.com/')
      return
    }
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])
  return <dialog ref={dialog} aria-labelledby="heading" onCancel={close}>
    <button id="close" aria-label="Close" onClick={close}>×</button>
    <h2 id="heading">{seconds === null ? 'Fill in your details' : 'Preview complete'}</h2>
    <p id="choice">Your choice · {gift.name}</p>
    {seconds === null ? <form autoComplete="off" onSubmit={async event => {
      event.preventDefault()
      setError('')
      setSaving(true)
      const form = new FormData(event.currentTarget)
      try {
        const response = await fetch('/api/profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_PROFILE_WRITE_TOKEN || ''}`
          },
          body: JSON.stringify({
            employeeId: form.get('employeeId'),
            email: form.get('email')
          })
        })
        if (!response.ok) {
          const result = await response.json().catch(() => ({}))
          throw new Error(result.error || 'Unable to save your details')
        }
        setSeconds(3)
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setSaving(false)
      }
    }}>
      <label>Employee ID<input name="employeeId" required pattern=".*\S.*" placeholder="Sample employee ID"/></label>
      <label>Email ID<input name="email" required type="email" placeholder="sample@example.com"/></label>
      <small>Enter the details </small>
      {error && <small role="alert">{error}</small>}
      <button id="next" disabled={saving}>{saving ? 'Saving…' : 'Next →'}</button>
    </form> : <>
      <p>gift request was submitted.</p>
      <p>Opening <a href="https://app.keka.com/">Keka login</a> in {seconds} seconds…</p>
      <button id="next" onClick={close}>Cancel redirect</button>
    </>}
  </dialog>
}
