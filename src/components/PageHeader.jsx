import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/**
 * Interior page banner, set like a maison's section opener: small caps
 * breadcrumb and eyebrow, a large light serif title, a serif lead, all
 * centred on plain paper and closed by a hairline. Colours follow the theme.
 */
export default function PageHeader({ eyebrow, title, lead, crumbs = [], children }) {
  return (
    <header className="relative border-b border-espresso/10 bg-cream pb-16 pt-32 text-espresso md:pb-20 md:pt-40">
      <div className="container-x">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-9">
            <ol className="flex flex-wrap items-center justify-center gap-2.5 font-sans text-[0.62rem] font-medium uppercase tracking-[0.22em] text-cocoa/65">
              <li>
                <Link to="/" className="transition-colors hover:text-espresso">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-px w-3 bg-cocoa/40" />
                  {crumb.to ? (
                    <Link to={crumb.to} className="transition-colors hover:text-espresso">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-espresso">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {eyebrow && <p className="eyebrow text-caramel">{eyebrow}</p>}
          <h1 className="mt-5 text-[clamp(2.3rem,5.4vw,4rem)] font-light leading-[1.06] text-espresso">
            {title}
          </h1>
          {lead && (
            <p className="mx-auto mt-6 max-w-xl font-display text-[1.15rem] font-light leading-[1.7] text-cocoa/85">
              {lead}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </header>
  )
}
