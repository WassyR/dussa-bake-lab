import { Reveal } from '../components/ui'
import { useCatalog } from '../context/CatalogContext'
import { money } from '../lib/format'

function buildDetails(fulfilment) {
  return [
    {
      label: 'Lead time',
      title: `${fulfilment.leadDays?.standard ?? 2} days for most orders`,
      body: `Custom designs need ${fulfilment.leadDays?.custom ?? 4} days, wedding tiers ${fulfilment.leadDays?.wedding ?? 14}. Contact us if you need it sooner.`,
    },
    {
      label: 'Collection',
      title: 'Pick up in Kigali',
      body: 'Choose a collection time at checkout. We will confirm the location with your order.',
    },
    {
      label: 'Delivery',
      title: `${money(fulfilment.deliveryFee)} citywide`,
      body: `Free over ${money(fulfilment.freeDeliveryOver)}. Choose your delivery area at checkout.`,
    },
    {
      label: 'Payment',
      title: 'MoMo, Airtel, bank or cash',
      body: `Standard orders are paid on delivery or collection. Custom orders need a ${fulfilment.depositPercent}% deposit to hold the date.`,
    },
  ]
}

/**
 * The practical answers people look for before ordering, set as four columns
 * between hairlines — no icon tiles, no card box — and one quiet link below.
 */
export default function InfoCards() {
  const { fulfilment, contact } = useCatalog()
  const details = buildDetails(fulfilment)
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery || contact.location)}`

  return (
    <section className="border-t border-espresso/10 bg-cream py-20 md:py-24">
      <div className="container-x">
        <p className="eyebrow text-center text-caramel">Good to know</p>
        <Reveal>
          <dl className="mt-10 grid border-y border-espresso/12 sm:grid-cols-2 lg:grid-cols-4">
            {details.map((d, i) => (
              <div
                key={d.label}
                className={[
                  'border-b border-espresso/12 py-9 sm:pr-8 lg:border-b-0',
                  i % 2 === 1 ? 'sm:border-l sm:pl-8' : '',
                  i > 0 ? 'lg:border-l lg:pl-8' : '',
                  i >= 2 ? 'sm:border-b-0' : '',
                ].join(' ')}
              >
                <dt className="font-sans text-[0.66rem] font-medium uppercase tracking-[0.22em] text-caramel">
                  {d.label}
                </dt>
                <dd className="mt-3">
                  <span className="block font-display text-[1.25rem] font-light leading-snug text-espresso">
                    {d.title}
                  </span>
                  <span className="mt-2 block text-[0.875rem] leading-relaxed text-cocoa/75">{d.body}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-10 text-center">
          <a href={mapUrl} target="_blank" rel="noreferrer noopener" className="maison-link text-espresso">
            Find us in Kigali
          </a>
        </div>
      </div>
    </section>
  )
}
