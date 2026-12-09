import { Button, Reveal } from '../components/ui'
import { BRAND } from '../data/site'
import { whatsappEnquiryLink } from '../lib/orders'

/**
 * The closing note, set like Du Pain et des Idées' quote panel: one sentence
 * in a large light serif on a soft colour field, a caps attribution, and two
 * slim buttons. No floating photographs and no glow.
 */
export default function CtaBanner() {
  return (
    <section className="bg-blush py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-4xl text-center">
          <blockquote>
            <p className="font-display text-[clamp(1.9rem,4.6vw,3.4rem)] font-extralight leading-[1.18] text-espresso">
              « {BRAND.tagline} »
            </p>
            <footer className="eyebrow mt-8 text-caramel">{BRAND.name} · Kigali</footer>
          </blockquote>

          <p className="mx-auto mt-10 max-w-lg font-display text-[1.1rem] font-light leading-[1.7] text-cocoa/85">
            Have a cake in mind? Share your date and what you are looking for, and we will help
            you work out the size, flavour and details.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button to="/order">Start your order</Button>
            <Button href={whatsappEnquiryLink()} variant="outline">
              Chat on WhatsApp
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
