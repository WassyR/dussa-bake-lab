import { InstagramIcon } from '../components/BrandIcons'
import CreationImage from '../components/CreationImage'
import { GALLERY_PHOTOS } from '../data/photography'
import { useCatalog } from '../context/CatalogContext'

/**
 * The Instagram block the way Poilâne sets theirs: a small caps heading with
 * the handle, then a tight grid of square photographs with no frames, no
 * captions over them and no carousel. The pictures sit edge to edge.
 */
export default function GalleryStrip() {
  const { gallery, contact } = useCatalog()
  const bakeryPhotos = gallery.length > 0
  const items = (bakeryPhotos ? gallery : GALLERY_PHOTOS).slice(0, 6)
  const instagramUrl = contact.instagramUrl || `https://www.instagram.com/${contact.instagram}`

  return (
    <section className="border-t border-espresso/10 bg-cream py-20 md:py-28">
      <div className="container-x">
        <div className="text-center">
          <p className="eyebrow text-caramel">Follow the bakery</p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex items-center gap-3 font-sans text-[clamp(1.05rem,2vw,1.35rem)] font-normal uppercase tracking-[0.2em] text-espresso transition-opacity hover:opacity-60"
          >
            <InstagramIcon size={18} strokeWidth={1.5} />@{contact.instagram}
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-3 gap-1 md:grid-cols-6">
          {items.map((item, i) => (
            <li key={item.url || i}>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group block overflow-hidden bg-blush"
                aria-label={item.caption || `Photo ${i + 1} on Instagram`}
              >
                <CreationImage
                  photo={item.url}
                  alt={item.caption || 'Cake and bakery inspiration'}
                  seed={`gallery-${i}`}
                  className="!aspect-square transition-[transform,opacity] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:opacity-90"
                />
              </a>
            </li>
          ))}
        </ul>

        {!bakeryPhotos && (
          <p className="mt-6 text-center font-display text-[0.95rem] font-light italic text-cocoa/70">
            Inspiration photos. Ask us what we can make for you.
          </p>
        )}
      </div>
    </section>
  )
}
