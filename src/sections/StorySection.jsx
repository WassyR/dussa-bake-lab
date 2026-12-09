import { Link } from 'react-router-dom'
import CreationImage from '../components/CreationImage'
import { Reveal, Section } from '../components/ui'
import { VALUES } from '../data/content'

/**
 * The story, laid out like a Du Pain et des Idées spread: one large
 * photograph, the words set apart with plenty of air, the values as a list
 * between hairlines, and a small second photograph placed off to one side.
 * No frames, no overlaps, no collage — the asymmetry does the work.
 */
export default function StorySection() {
  return (
    <Section className="border-t border-espresso/10 bg-cream">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <CreationImage
            art="cakeSlice"
            flavorArt="chocolate"
            seed="story-slice"
            alt="A slice of layered cake"
            className="!aspect-[4/5]"
          />
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <p className="eyebrow text-caramel">Our story</p>
            <h2 className="mt-5 text-[clamp(2.1rem,4.2vw,3.2rem)] font-light leading-[1.1] text-espresso">
              A bakery in Kigali that loves{' '}
              <span className="italic text-caramel">a good slice of cake.</span>
            </h2>
            <p className="mt-7 max-w-lg font-display text-[1.15rem] font-light leading-[1.75] text-cocoa/85">
              We bake cakes and treats for birthdays, weddings and everyday gatherings. Tell us
              what you like and who you are sharing it with, and we will make it for your date.
            </p>
          </Reveal>

          <ul className="mt-12 border-b border-espresso/12">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.06} as="li">
                <div className="grid gap-1 border-t border-espresso/12 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <h3 className="font-display text-[1.2rem] font-light text-espresso">
                    {value.title}
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-cocoa/75">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-12 flex items-end justify-between gap-8">
            <Link to="/about" className="maison-link mb-2 text-espresso">
              Read our story
            </Link>
            <Reveal delay={0.1} className="w-36 shrink-0 md:w-48">
              <CreationImage
                art="cupcake"
                flavorArt="vanilla"
                seed="story-cupcake"
                alt="A decorated cupcake"
                className="!aspect-[3/4]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}
