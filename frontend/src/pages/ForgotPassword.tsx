import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Banner from '../components/Banner'

interface ForgotResponse {
  message: string
  previewUrl?: string
  resetUrl?: string
}

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<ForgotResponse | null>(null)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    setResult(null)
    try {
      const res = await api<ForgotResponse>('/auth/forgot-password', { body: { email } })
      setResult(res)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Banner title="Forgot Password" crumbs={[{ label: 'Account', to: '/auth' }, { label: 'Forgot Password' }]} />
      <section className="container section">
        <form className="form-card" onSubmit={submit}>
          <p className="muted small" style={{ margin: 0 }}>
            Enter the email address associated with your account and we&apos;ll send you a link to reset your password.
          </p>
          <label>
            Email
            <input
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          {error && <p className="error">{error}</p>}
          {result && (
            <div className="success">
              <p style={{ margin: 0 }}>{result.message}</p>
              {result.previewUrl && (
                <p className="small" style={{ margin: '8px 0 0' }}>
                  Test email preview:{' '}
                  <a className="link" href={result.previewUrl} target="_blank" rel="noreferrer">
                    Open email preview
                  </a>
                </p>
              )}
              {result.resetUrl && (
                <p className="small" style={{ margin: '8px 0 0' }}>
                  SMTP not configured (dev mode):{' '}
                  <a className="link" href={result.resetUrl}>
                    Open reset link
                  </a>
                </p>
              )}
            </div>
          )}
          <button className="btn btn-gold btn-block" disabled={busy}>
            {busy ? 'Sending…' : 'Send Reset Link'}
          </button>
          <p className="muted small center">
            Remember your password? <Link to="/auth" className="link">Sign in</Link>
          </p>
        </form>
      </section>
    </>
  )
}
