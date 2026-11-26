import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../api'
import Banner from '../components/Banner'
import PasswordInput from '../components/PasswordInput'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!token) {
      setError('Reset link is missing a valid token. Please request a new link.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match')
      return
    }
    setBusy(true)
    setError('')
    try {
      await api('/auth/reset-password', { body: { token, password } })
      setDone(true)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <Banner title="Reset Password" crumbs={[{ label: 'Account', to: '/auth' }, { label: 'Reset Password' }]} />
      <section className="container section">
        <div className="form-card">
          {done ? (
            <>
              <div className="success">
                Your password has been reset successfully. You can now sign in with your new password.
              </div>
              <Link to="/auth" className="btn btn-gold btn-block">Sign In</Link>
            </>
          ) : !token ? (
            <>
              <p className="error" style={{ margin: 0 }}>
                This password reset link is invalid or incomplete.
              </p>
              <Link to="/forgot-password" className="btn btn-gold btn-block">Request a New Link</Link>
            </>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p className="muted small" style={{ margin: 0 }}>
                Enter your new password below (at least 6 characters).
              </p>
              <label>
                New Password
                <PasswordInput
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <label>
                Confirm New Password
                <PasswordInput
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </label>
              {error && <p className="error" style={{ margin: 0 }}>{error}</p>}
              <button className="btn btn-gold btn-block" disabled={busy}>
                {busy ? 'Resetting…' : 'Reset Password'}
              </button>
              <p className="muted small center" style={{ margin: 0 }}>
                <Link to="/auth" className="link">Back to Sign In</Link>
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
