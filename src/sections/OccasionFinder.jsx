import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import CreationImage from '../components/CreationImage'
import { Button, Section } from '../components/ui'
import { fromPrice, isQuoteProduct } from '../data/catalog'
import { useCatalog } from '../context/CatalogContext'
import { money, classNames } from '../lib/format'

/**
 * "What are we celebrating?" — picking an occasion filters the catalogue live.
 * The occasions read as a row of small capitals with the active one
 * underlined, like a maison's category bar, and the suggestions are
 * photographs with names beneath, not cards in a box.
 */
export default function OccasionFinder() {
  const { occasions, productsForOccasion } = useCatalog()
  const [active, setActive] = useState(occasions[0].id)
  const occasion = occasions.find((o) => o.id === active) || occasions[0]
  const matches = productsForOccasion(occasion.id).slice(0, 3)

  return (
    <Section className="border-t border-espresso/10 bg-cream">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-caramel">Occasions</p>
          <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.2rem)] font-light leading-[1.08] text-espresso">
            What are we celebrating?
          </h2>
        </div>

        {/* Scrolls sideways on a phone instead of wrapping into a pile. */}
        <div className="-mx-5 mt-10 overflow-x-auto px-5 md:mx-0 md:px-0">
          <div className="mx-auto flex w-max gap-7 border-b border-espresso/12 md:gap-10">
            {occasions.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setActive(o.id)}
                aria-pressed={active === o.id}
                className={classNames(
                  'eyebrow relative whitespace-nowrap pb-4 text-[0.64rem] transition-colors duration-300',
                  active === o.id ? 'text-espresso' : 'text-cocoa/60 hover:text-espresso',
                )}
              >
                {o.label}
                {active === o.id && (
                  <motion.span
                    layoutId="occasion-active"
                    className="absolute inset-x-0 -bottom-px h-px bg-espresso"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center"
          >
            <div>
              <h3 className="font-display text-[2rem] font-light italic leading-tight text-espresso">
                {occasion.label}
              </h3>
              <p className="mt-4 max-w-sm font-display text-[1.1rem] font-light leading-[1.7] text-cocoa/85">
                {occasion.note}
              </p>
              <Link to={`/creations?occasion=${occasion.id}`} className="maison-link mt-8 text-espresso">
                Everything for {occasion.label.toLowerCase()}
              </Link>
            </div>

            <ul className="grid grid-cols-3 gap-3 md:gap-6">
              {matches.map((product) => (
                <li key={product.slug}>
                  <Link to={`/creations/${product.slug}`} className="group block text-center">
                    <div className="overflow-hidden bg-blush">
                      <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
                        <CreationImage
                          photo={product.photo}
                          art={product.art}
                          flavorArt={product.flavorArt}
                          seed={product.slug}
                          alt={product.name}
                          className="!aspect-[4/5]"
                        />
                      </div>
                    </div>
                    <h4 className="mt-4 font-sans text-[0.62rem] font-medium uppercase leading-snug tracking-[0.14em] text-espresso md:text-[0.7rem]">
                      {product.name}
                    </h4>
                    <p className="mt-1.5 text-[0.75rem] text-cocoa/70">
                      {fromPrice(product) === null ? 'Ask for a quote' : `${isQuoteProduct(product) || product.sizes.length > 1 ? 'From ' : ''}${money(fromPrice(product))}`}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="mt-16 text-center">
          <Button to="/order">Start your order</Button>
        </div>
      </div>
    </Section>
  )
}
