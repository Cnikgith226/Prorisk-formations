import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Check, Loader2, GraduationCap } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import AuthShell, { fieldContainerVariants, fieldItemVariants } from '@/pages/auth/AuthShell'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'w-full rounded-xl border border-night-700 bg-night-900/60 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-500 transition-colors focus:border-amber-400 focus:outline-none'

type Status = 'idle' | 'loading' | 'success'

interface FieldErrors {
  firstName?: string
  lastName?: string
  email?: string
  password?: string
  confirm?: string
  cgu?: string
}

function passwordScore(pw: string): number {
  if (!pw) return 0
  let score = 0
  if (pw.length >= 8) score += 1
  if (pw.length >= 12) score += 1
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 1
  if (/\d/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1
  return Math.min(4, score)
}

const STRENGTH_LABELS = ['', 'Faible', 'Moyen', 'Bon', 'Excellent']
const STRENGTH_COLORS = ['bg-night-700', 'bg-signal-red', 'bg-amber-400', 'bg-amber-300', 'bg-teal-400']

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [cgu, setCgu] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [shake, setShake] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [apiError, setApiError] = useState('')

  const score = passwordScore(password)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (status !== 'idle') return

    const nextErrors: FieldErrors = {}
    if (!firstName.trim()) nextErrors.firstName = 'Votre prénom est requis.'
    if (!lastName.trim()) nextErrors.lastName = 'Votre nom est requis.'
    if (!EMAIL_RE.test(email)) nextErrors.email = 'Veuillez saisir une adresse email valide.'
    if (password.length < 8) nextErrors.password = '8 caractères minimum.'
    if (confirm !== password) nextErrors.confirm = 'Les mots de passe ne correspondent pas.'
    if (!cgu) nextErrors.cgu = 'Vous devez accepter les CGU pour continuer.'
    setErrors(nextErrors)
    setApiError('')

    if (Object.keys(nextErrors).length > 0) {
      setShake((s) => s + 1)
      return
    }

    setStatus('loading')
    const ok = await register({ email, password, first_name: firstName, last_name: lastName })
    if (ok) {
      setStatus('success')
      window.setTimeout(() => navigate('/dashboard'), 800)
    } else {
      setStatus('idle')
      setApiError('Cet email est déjà utilisé. Essayez de vous connecter.')
    }
  }

  return (
    <AuthShell
      title={
        <>
          Créez votre <em className="font-semibold italic text-amber-400">compte</em>
        </>
      }
      subtitle="Inscription en 1 minute, accès immédiat après paiement."
      shakeSignal={shake}
      footer={
        <>
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-semibold text-amber-400 transition-colors hover:text-amber-300">
            Se connecter
          </Link>
        </>
      }
    >
      <AnimatePresence>
        {status === 'idle' && apiError ? (
          <motion.p
            key="api-error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-sm text-red-300"
          >
            {apiError}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <motion.form
        variants={fieldContainerVariants}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5"
      >
        <motion.div variants={fieldItemVariants} className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="register-firstname" className="label-mono mb-2 block text-ivory-300">
              Prénom *
            </label>
            <input
              id="register-firstname"
              type="text"
              autoComplete="given-name"
              placeholder="Jean"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={cn(inputClass, errors.firstName && 'border-signal-red')}
              aria-invalid={Boolean(errors.firstName)}
            />
            {errors.firstName && <p className="mt-2 text-xs text-signal-red">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="register-lastname" className="label-mono mb-2 block text-ivory-300">
              Nom *
            </label>
            <input
              id="register-lastname"
              type="text"
              autoComplete="family-name"
              placeholder="Dupont"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={cn(inputClass, errors.lastName && 'border-signal-red')}
              aria-invalid={Boolean(errors.lastName)}
            />
            {errors.lastName && <p className="mt-2 text-xs text-signal-red">{errors.lastName}</p>}
          </div>
        </motion.div>

        <motion.div variants={fieldItemVariants}>
          <label htmlFor="register-email" className="label-mono mb-2 block text-ivory-300">
            Email professionnel *
          </label>
          <input
            id="register-email"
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
          <label htmlFor="register-password" className="label-mono mb-2 block text-ivory-300">
            Mot de passe *
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="8 caractères minimum"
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
          {/* Jauge de force — 4 segments, rouge → ambre → teal */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex flex-1 gap-1.5" aria-hidden>
              {[1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={cn(
                    'h-1.5 flex-1 rounded-full transition-colors duration-300',
                    i <= score ? STRENGTH_COLORS[score] : 'bg-night-700',
                  )}
                />
              ))}
            </div>
            {score > 0 && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
                {STRENGTH_LABELS[score]}
              </span>
            )}
          </div>
          {errors.password && <p className="mt-2 text-xs text-signal-red">{errors.password}</p>}
        </motion.div>

        <motion.div variants={fieldItemVariants}>
          <label htmlFor="register-confirm" className="label-mono mb-2 block text-ivory-300">
            Confirmation *
          </label>
          <input
            id="register-confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Confirmez votre mot de passe"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={cn(inputClass, errors.confirm && 'border-signal-red')}
            aria-invalid={Boolean(errors.confirm)}
          />
          {errors.confirm && <p className="mt-2 text-xs text-signal-red">{errors.confirm}</p>}
        </motion.div>

        <motion.div variants={fieldItemVariants}>
          <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed text-ivory-300">
            <input
              type="checkbox"
              checked={cgu}
              onChange={(e) => setCgu(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer appearance-none rounded border border-night-700 bg-night-900/60 transition-colors checked:border-amber-400 checked:bg-amber-400"
              aria-invalid={Boolean(errors.cgu)}
            />
            <span>
              J'accepte les{' '}
              <Link to="/cgv" className="text-amber-400 underline decoration-amber-400/40 underline-offset-2 transition-colors hover:text-amber-300">
                CGV
              </Link>{' '}
              et la{' '}
              <Link to="/confidentialite" className="text-amber-400 underline decoration-amber-400/40 underline-offset-2 transition-colors hover:text-amber-300">
                politique de confidentialité
              </Link>
              .
            </span>
          </label>
          {errors.cgu && <p className="mt-2 text-xs text-signal-red">{errors.cgu}</p>}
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
            {status === 'success'
              ? 'Compte créé'
              : status === 'loading'
                ? 'Création du compte…'
                : 'Créer mon compte'}
          </button>
        </motion.div>
      </motion.form>

      {/* Bandeau discret après inscription : accès démo aux 12 formations */}
      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-teal-400/30 bg-teal-400/10 p-3.5"
            role="status"
          >
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
            <p className="text-xs leading-relaxed text-ivory-300">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-teal-400">
                Compte démo
              </span>
              <br />
              Accès intégral aux 12 formations activé — votre progression est déjà enregistrée.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
