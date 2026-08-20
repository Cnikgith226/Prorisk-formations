import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Check, Loader2 } from 'lucide-react'
import AuthShell, { fieldContainerVariants, fieldItemVariants } from '@/pages/auth/AuthShell'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'w-full rounded-xl border border-night-700 bg-night-900/60 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-500 transition-colors focus:border-amber-400 focus:outline-none'

type Status = 'idle' | 'loading' | 'success'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login } = useAuth()
  const redirectPath = searchParams.get('redirect') || '/dashboard'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [shake, setShake] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [forgotHint, setForgotHint] = useState(false)
  const [apiError, setApiError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return

    const nextErrors: { email?: string; password?: string } = {}
    if (!EMAIL_RE.test(email)) nextErrors.email = 'Veuillez saisir une adresse email valide.'
    if (!password) nextErrors.password = 'Veuillez saisir votre mot de passe.'
    setErrors(nextErrors)
    setApiError('')

    if (Object.keys(nextErrors).length > 0) {
      setShake((s) => s + 1)
      return
    }

    setStatus('loading')
    try {
      const user = await login(email, password)
      setStatus('success')
      const target = user?.role === 'admin' ? '/admin' : redirectPath
      window.setTimeout(() => navigate(target), 800)
    } catch (err: unknown) {
      setStatus('idle')
      setApiError(err instanceof Error ? err.message : 'Email ou mot de passe incorrect.')
      setShake((s) => s + 1)
    }
  }

  return (
    <AuthShell
      title={
        <>
          Bon retour <em className="font-semibold italic text-amber-400">parmi nous</em>
        </>
      }
      subtitle="Accédez à vos formations et attestations."
      shakeSignal={shake}
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link to="/register" className="font-semibold text-amber-400 transition-colors hover:text-amber-300">
            Créer un compte
          </Link>
        </>
      }
    >
      <motion.form
        variants={fieldContainerVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        {apiError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border border-signal-red/40 bg-signal-red/10 px-4 py-3 text-sm text-signal-red"
          >
            {apiError}
          </motion.div>
        )}
        <motion.div variants={fieldItemVariants}>
          <label htmlFor="login-email" className="label-mono mb-2 block text-ivory-300">
            Email *
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="vous@entreprise.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(inputClass, errors.email && 'border-signal-red')}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-2 text-xs text-signal-red">{errors.email}</p>}
        </motion.div>

        <motion.div variants={fieldItemVariants}>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="login-password" className="label-mono text-ivory-300">
              Mot de passe *
            </label>
            <button
              type="button"
              onClick={() => setForgotHint((v) => !v)}
              className="text-xs font-medium text-amber-400 transition-colors hover:text-amber-300"
            >
              Mot de passe oublié ?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Votre mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={cn(inputClass, 'pr-11', errors.password && 'border-signal-red')}
              aria-invalid={Boolean(errors.password)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory-500 transition-colors hover:text-ivory-50"
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-2 text-xs text-signal-red">{errors.password}</p>}
          {forgotHint && (
            <p className="mt-2 rounded-lg border border-night-700 bg-night-900/60 px-3 py-2 text-xs text-ivory-300">
              Un lien de réinitialisation serait envoyé à votre adresse email.
            </p>
          )}
        </motion.div>

        <motion.div variants={fieldItemVariants}>
          <button
            type="submit"
            disabled={status !== 'idle'}
            className={cn(
              'flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all',
              status === 'success'
                ? 'bg-teal-400 text-night-950'
                : 'bg-amber-400 text-night-950 hover:-translate-y-0.5 hover:bg-amber-300 disabled:translate-y-0 disabled:opacity-90',
            )}
          >
            {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}
            {status === 'success' && <Check className="h-4 w-4" />}
            {status === 'success' ? 'Connexion réussie' : status === 'loading' ? 'Connexion…' : 'Se connecter'}
          </button>
        </motion.div>
      </motion.form>
    </AuthShell>
  )
}
