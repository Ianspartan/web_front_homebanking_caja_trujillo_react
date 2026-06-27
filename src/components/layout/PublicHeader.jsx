import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Search } from 'lucide-react'
import Logo from '../ui/Logo.jsx'

const NAV = [
  { label: 'Para ti', href: '#productos' },
  { label: 'Para tu negocio', href: '#productos' },
  { label: 'Canales alternativos', href: '#beneficios' },
]

export default function PublicHeader() {
  const navigate = useNavigate()
  const [openBanking, setOpenBanking] = useState(false)

  return (
    <header className="lp-header caja-header">
      <div className="caja-header__top">
        <button
          className="caja-header__logo"
          onClick={() => navigate('/')}
          aria-label="Caja Trujillo — Inicio"
        >
          <Logo size={72} variant="light" subtitle="" />
        </button>

        <div className="caja-header__actions">
          <button
            className="caja-header__consulta"
            type="button"
          >
            <span>
              Consulta aquí tu nuevo nro. de
              <br />
              cuenta de ahorros y nro. de crédito
            </span>
            <Search size={30} strokeWidth={3} />
          </button>

          <div className="caja-header__banking">
            <button
              className="caja-header__banking-btn"
              type="button"
              onClick={() => setOpenBanking((v) => !v)}
            >
              HOMEBANKING
              <ChevronDown size={16} strokeWidth={3} />
            </button>

            {openBanking && (
              <div className="caja-header__banking-menu">
                <button type="button" onClick={() => navigate('/login')}>
                  Para personas
                </button>
                <button type="button" onClick={() => navigate('/login')}>
                  Para empresas
                </button>
                <button type="button" onClick={() => navigate('/login')}>
                  Pago de planillas
                </button>
              </div>
            )}
          </div>

          <button
            className="lp-burger"
            aria-label="Menú"
            onClick={() => setOpenBanking((v) => !v)}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <div className="caja-header__nav">
        <nav>
          {NAV.map((n) => (
            <a key={n.label} href={n.href}>
              {n.label}
              <ChevronDown size={13} strokeWidth={3} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}