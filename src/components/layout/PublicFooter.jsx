import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Globe,
} from 'lucide-react'
import Logo from '../ui/Logo.jsx'

const COLS = [
  {
    title: 'Productos',
    links: [
      'Cuentas de ahorro',
      'Créditos',
      'Microempresa',
      'Transferencias',
      'Canales digitales',
    ],
  },
  {
    title: 'Caja Trujillo',
    links: [
      'Quiénes somos',
      'Agencias',
      'Transparencia',
      'Trabaja con nosotros',
      'Noticias',
    ],
  },
  {
    title: 'Atención',
    links: [
      'Preguntas frecuentes',
      'Libro de reclamaciones',
      'Seguridad digital',
      'Tarifario',
      'Contáctanos',
    ],
  },
]

export default function PublicFooter() {
  return (
    <footer className="lp-footer" id="footer">

      <div className="lp-footer-inner">

        <div className="lp-footer-brand">

          <Logo
            size={48}
            variant="light"
            subtitle=""
          />

          <p>
            Caja Trujillo pone a tu disposición su plataforma
            Homebanking para realizar consultas, pagos,
            transferencias y operaciones financieras de manera
            rápida y segura.
          </p>

          <div className="lp-social">
            <a href="#">
              <Facebook size={18} />
            </a>

            <a href="#">
              <Instagram size={18} />
            </a>

            <a href="#">
              <Globe size={18} />
            </a>
          </div>

        </div>

        {COLS.map((c) => (

          <div
            className="lp-footer-col"
            key={c.title}
          >

            <h4>{c.title}</h4>

            <ul>

              {c.links.map((l) => (

                <li key={l}>
                  <a href="#">
                    {l}
                  </a>
                </li>

              ))}

            </ul>

          </div>

        ))}

        <div className="lp-footer-col">

          <h4>Contáctanos</h4>

          <ul className="lp-contact">

            <li>
              <Phone size={15} />
              Central telefónica: (044) 481-300
            </li>

            <li>
              <Mail size={15} />
              informes@cajatrujillo.com.pe
            </li>

            <li>
              <MapPin size={15} />
              Trujillo - Perú
            </li>

          </ul>

        </div>

      </div>

      <div className="hb-franja-top" />

      <div className="lp-footer-legal">
        © 2026 Caja Trujillo · Homebanking · Proyecto académico desarrollado con React + FastAPI + PostgreSQL.
      </div>

    </footer>
  )
}