import { useNavigate } from 'react-router-dom'
import {
  CreditCard, Wallet, PiggyBank, Send, Smartphone, ShieldCheck,
  Clock, MapPin, ArrowRight, Lock, BadgePercent, Briefcase,
  Search, Headphones, Building2, Users,
} from 'lucide-react'
import PublicHeader from '../components/layout/PublicHeader.jsx'
import PublicFooter from '../components/layout/PublicFooter.jsx'

const PRODUCTOS = [
  {
    icon: PiggyBank,
    color: '#e30613',
    titulo: 'Ahorros',
    desc: 'Abre tu cuenta de ahorros y administra tu dinero de forma simple y segura.',
  },
  {
    icon: BadgePercent,
    color: '#e30613',
    titulo: 'Créditos',
    desc: 'Solicita financiamiento para tus metas personales, familiares o de negocio.',
  },
  {
    icon: Briefcase,
    color: '#e30613',
    titulo: 'Empresas',
    desc: 'Soluciones para microempresas, emprendedores y negocios en crecimiento.',
  },
  {
    icon: Send,
    color: '#e30613',
    titulo: 'Operaciones',
    desc: 'Realiza transferencias, pagos y consultas desde nuestros canales digitales.',
  },
]

const BENEFICIOS = [
  {
    icon: Smartphone,
    titulo: 'Canales digitales',
    desc: 'Accede a tus productos desde Homebanking de manera rápida y segura.',
  },
  {
    icon: ShieldCheck,
    titulo: 'Seguridad',
    desc: 'Protegemos tus operaciones con autenticación y control de acceso.',
  },
  {
    icon: Clock,
    titulo: 'Atención 24/7',
    desc: 'Consulta saldos, créditos y movimientos cuando lo necesites.',
  },
  {
    icon: MapPin,
    titulo: 'Cercanía',
    desc: 'Caja Trujillo acompaña a sus clientes con soluciones financieras accesibles.',
  },
]

const ACCESOS = [
  { icon: Search, label: 'Consulta de cuentas' },
  { icon: Wallet, label: 'Cuentas de ahorro' },
  { icon: CreditCard, label: 'Pago de créditos' },
  { icon: Headphones, label: 'Atención al cliente' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="lp-page caja-landing">
      <PublicHeader />

      <section className="caja-hero">
        <div className="caja-hero__content">
          <div className="caja-hero__text">
            <span className="caja-hero__tag">Caja Trujillo · Homebanking</span>

            <h1>
              Realiza tus operaciones
              <br />
              de forma rápida y segura
            </h1>

            <p>
              Consulta tus productos, paga tus créditos, revisa tus movimientos y solicita
              financiamiento desde el portal digital de Caja Trujillo.
            </p>

            <div className="caja-hero__actions">
              <button
                className="caja-btn caja-btn--primary"
                onClick={() => navigate('/login')}
              >
                <Lock size={18} />
                Ingresar a Homebanking
              </button>

              <a className="caja-btn caja-btn--outline" href="#productos">
                Ver productos
                <ArrowRight size={18} />
              </a>
            </div>
          </div>

          <div className="caja-hero__card">
            <div className="caja-hero__card-icon">
              <ShieldCheck size={42} />
            </div>
            <h3>Seguridad en tus operaciones</h3>
            <p>
              Recuerda no compartir tus claves, códigos de seguridad ni datos personales
              por llamadas, mensajes o enlaces sospechosos.
            </p>
            <button onClick={() => navigate('/login')}>
              Acceder al portal
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="caja-quickbar">
        {ACCESOS.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="caja-quick"
              onClick={() => navigate('/login')}
            >
              <Icon size={24} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </section>

      <section className="lp-section caja-section" id="productos">
        <div className="lp-section-head">
          <span className="caja-section__tag">Productos y servicios</span>
          <h2>Soluciones financieras para ti</h2>
          <p>
            Accede a productos de ahorro, crédito y operaciones digitales desde una
            plataforma integrada.
          </p>
        </div>

        <div className="lp-products caja-products">
          {PRODUCTOS.map((p) => {
            const Icon = p.icon
            return (
              <article className="lp-product caja-product" key={p.titulo}>
                <span
                  className="lp-product-icon caja-product__icon"
                  style={{ background: `${p.color}14`, color: p.color }}
                >
                  <Icon size={28} />
                </span>

                <h3>{p.titulo}</h3>
                <p>{p.desc}</p>

                <button
                  className="lp-product-link caja-product__link"
                  onClick={() => navigate('/login')}
                >
                  Ver más
                  <ArrowRight size={15} />
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <section className="caja-banner">
        <div>
          <span>Homebanking Caja Trujillo</span>
          <h2>Todo lo que necesitas en un solo portal</h2>
          <p>
            Gestiona cuentas, créditos, pagos y movimientos desde un entorno moderno,
            seguro y conectado al Core Financiero.
          </p>
        </div>

        <button onClick={() => navigate('/login')}>
          Ingresar ahora
          <ArrowRight size={18} />
        </button>
      </section>

      <section className="lp-section caja-section" id="beneficios">
        <div className="lp-section-head">
          <span className="caja-section__tag">Beneficios</span>
          <h2>Una banca digital cercana y segura</h2>
          <p>
            Plataforma diseñada para facilitar la experiencia financiera de los clientes.
          </p>
        </div>

        <div className="lp-benefits caja-benefits">
          {BENEFICIOS.map((b) => {
            const Icon = b.icon
            return (
              <div className="lp-benefit caja-benefit" key={b.titulo}>
                <span className="lp-benefit-icon caja-benefit__icon">
                  <Icon size={24} />
                </span>
                <h3>{b.titulo}</h3>
                <p>{b.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="caja-info-strip">
        <div>
          <Building2 size={26} />
          <span>Red de agencias</span>
        </div>
        <div>
          <Users size={26} />
          <span>Atención para personas y negocios</span>
        </div>
        <div>
          <CreditCard size={26} />
          <span>Pagos y créditos en línea</span>
        </div>
      </section>

      <PublicFooter />
    </div>
  )
}