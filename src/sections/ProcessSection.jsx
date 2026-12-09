import { motion } from 'framer-motion'
import { Section } from '../components/ui'
import { PROCESS } from '../data/content'

/**
 * How ordering works, as four numbered columns between hairlines: large light
 * numerals, a title, a sentence. No icons in circles and no glow — the type
 * and the rules carry it, the way a maison sets its savoir-faire.
 */
export default function ProcessSection() {
  return (
    <Section className="bg-deep text-on-deep">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-accent">How it works</p>
            <h2 className="mt-4 text-[clamp(2.1rem,4.2vw,3.2rem)] font-light leading-[1.08] text-on-deep">
              From your idea to your order
            </h2>
          </div>
          <p className="max-w-sm font-display text-[1.1rem] font-light italic leading-relaxed text-on-deep/80">
            Choose what you like. We confirm the details and bake it for your date.
          </p>
        </div>

        <ol className="mt-16 grid border-t border-on-deep/15 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <motion.li
              key={step.step}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.75, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={[
                'border-b border-on-deep/15 py-10 sm:pr-8 lg:border-b-0',
                i > 0 ? 'lg:border-l lg:pl-8' : '',
                i % 2 === 1 ? 'sm:border-l sm:pl-8' : '',
              ].join(' ')}
            >
              <span className="block font-display text-[3.2rem] font-extralight leading-none text-accent">
                {step.step}
              </span>
              <h3 className="mt-6 font-sans text-[0.74rem] font-medium uppercase tracking-[0.18em] text-on-deep">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-[0.9rem] leading-relaxed text-on-deep/75">{step.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
