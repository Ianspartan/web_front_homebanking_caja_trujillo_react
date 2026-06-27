import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { CreditCard, Fingerprint, Lock, LogIn, ArrowLeft, Clock } from 'lucide-react'
import { useHBAuth } from '../hooks/useHBAuth.js'
import { extractError } from '../utils/format.js'
import Alert from '../components/ui/Alert.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function LoginPage() {
  const { login, isAuthenticated } = useHBAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [tarjeta, setTarjeta] = useState(location.state?.tarjeta || '')
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [recordar, setRecordar] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) navigate('/inicio', { replace: true })
  }, [isAuthenticated, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!/^\d{8}$/.test(dni.trim())) {
      setError('Ingresa un DNI válido de 8 dígitos.')
      return
    }

    setLoading(true)
    try {
      await login(tarjeta.trim(), password)
      navigate('/inicio', { replace: true })
    } catch (err) {
      setError(extractError(err, 'No se pudo iniciar sesión.'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="ct-login-page">
      <section className="ct-login-left">
        <div className="ct-login-brand">
          <Logo size={86} variant="light" subtitle="" />
        </div>

        <div className="ct-login-message">
          <p>Bienvenid@</p>
          <h1>
            al nuevo
            <br />
            Homebanking
          </h1>
        </div>

        <div className="ct-login-contact">
          <span>976-499-555</span>
          <span>@CajaTrujilloOficial</span>
          <span>soluciones@cajatrujillo.com.pe</span>
          <span>044-471000 · 0801-14700</span>
        </div>
      </section>

      <section className="ct-login-right">
        <div className="ct-login-timer">
          <Clock size={18} />
          Esta ventana se cerrará en 60 segundos
        </div>

        <div className="ct-login-box">
          <h2>ACCESO A PERSONAS</h2>

          <Alert tipo="error">{error}</Alert>

          <form onSubmit={onSubmit}>
            <div className="ct-field">
              <label htmlFor="tarjeta">Número de tarjeta</label>
              <div className="ct-input-wrap">
                <CreditCard size={20} />
                <input
                  id="tarjeta"
                  placeholder="Ej. cli000001"
                  autoComplete="username"
                  value={tarjeta}
                  onChange={(e) => setTarjeta(e.target.value)}
                  autoFocus
                  required
                />
              </div>
            </div>

            <label className="ct-recordar">
              <input
                type="checkbox"
                checked={recordar}
                onChange={(e) => setRecordar(e.target.checked)}
              />
              Recuérdame
            </label>

            <div className="ct-login-row">
              <div className="ct-field">
                <label htmlFor="dni">DNI</label>
                <div className="ct-input-wrap">
                  <Fingerprint size={20} />
                  <input
                    id="dni"
                    placeholder="Nro. de documento"
                    inputMode="numeric"
                    maxLength={8}
                    autoComplete="off"
                    value={dni}
                    onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="password">Clave</label>
                <div className="ct-input-wrap">
                  <Lock size={20} />
                  <input
                    id="password"
                    type="password"
                    placeholder="Clave de internet"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="ct-captcha">
              <span className="ct-captcha-box" />
              <span>No soy un robot</span>
              <small>reCAPTCHA</small>
            </div>

            <button
              type="submit"
              className="ct-login-btn"
              disabled={loading}
            >
              <LogIn size={18} />
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <a href="#clave" className="ct-login-key">
            Genera tu clave de 6 dígitos
          </a>

          <div className="ct-login-note">
            En caso de bloqueo de tu clave por internet, deberás esperar 24 horas
            para volver a acceder o acercarte a la agencia más cercana.
          </div>

          <Link to="/" className="ct-back-link">
            <ArrowLeft size={15} />
            Volver al inicio
          </Link>
        </div>
      </section>
    </div>
  )
}