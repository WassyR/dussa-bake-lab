import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { Section } from '../components/ui'
import { useCatalog } from '../context/CatalogContext'

/**
 * Favourites, presented like Pierre Hermé's "Découvrez l'univers": a centred
 * heading in small capitals over a calm grid of products, and one quiet link
 * to the full menu underneath rather than a button competing with them.
 */
export default function Bestsellers() {
  const { bestsellers } = useCatalog()
  const products = bestsellers().slice(0, 6)

  return (
    <Section className="border-t border-espresso/10 bg-cream">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-[clamp(1.05rem,2vw,1.35rem)] font-normal uppercase tracking-[0.2em] text-espresso">
            Find your favourite
          </h2>
          <p className="mt-4 font-display text-[1.125rem] font-light italic text-cocoa/80">
            Cookies from RWF 300, classic cupcakes from RWF 500, and cakes for your celebrations.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-8 lg:grid-cols-3">
          {products.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/creations" className="maison-link text-espresso">
            Browse the full menu
          </Link>
        </div>
      </div>
    </Section>
  )
}
