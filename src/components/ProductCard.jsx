import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import CreationImage from './CreationImage'
import { fromPrice, isQuoteProduct } from '../data/catalog'
import { money, classNames } from '../lib/format'

/**
 * A product, the way Pierre Hermé lists one: a tall photograph with nothing
 * laid over it, then a centred name in small capitals, a single italic line,
 * the price, and a slim outlined call to action. No badges, timers or tags —
 * the photograph does the selling.
 */
export default function ProductCard({ product, index = 0, className = '' }) {
  const price = fromPrice(product)
  const quote = isQuoteProduct(product)
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.06, 0.36), ease: [0.22, 1, 0.36, 1] }}
      className={classNames('group relative', className)}
    >
      <Link to={`/creations/${product.slug}`} className="flex h-full flex-col text-center">
        <div className="relative overflow-hidden bg-blush">
          <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
            <CreationImage
              photo={product.photo}
              art={product.art}
              flavorArt={product.flavorArt}
              alt={product.name}
              seed={product.slug}
              className="!aspect-[4/5]"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center px-2 pt-6">
          <h3 className="font-sans text-[0.8rem] font-medium uppercase leading-snug tracking-[0.16em] text-espresso">
            {product.name}
          </h3>
          {product.tagline && (
            <p className="mt-2 font-display text-[1rem] font-light italic text-cocoa/80">
              {product.tagline}
            </p>
          )}
          <p className="mt-3 text-[0.85rem] tabular-nums text-cocoa/85">
            {price === null ? (
              'Ask for a quote'
            ) : (
              <>
                <span className="text-cocoa/60">
                  {quote ? 'Starts from ' : product.sizes.length > 1 ? 'From ' : 'Per piece '}
                </span>
                {money(price)}
              </>
            )}
          </p>

          {/* Styled as a button, but the whole card is the link: a real
              button here would nest one interactive element in another. */}
          <span
            aria-hidden="true"
            className="mt-5 inline-flex h-10 items-center border border-espresso/60 px-6 font-sans text-[0.64rem] font-medium uppercase tracking-[0.2em] text-espresso transition-colors duration-300 group-hover:bg-espresso group-hover:text-cream"
          >
            {quote ? 'Plan your cake' : 'Order'}
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
