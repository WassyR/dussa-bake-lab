import { motion } from 'framer-motion'
import { Award, HeartHandshake, Leaf, Timer } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { BrandLogo } from '../components/BrandMark'
import ProcessSection from '../sections/ProcessSection'
import CtaBanner from '../sections/CtaBanner'
import { Button, Flourish, Reveal, Section, SectionHeading } from '../components/ui'
import { BRAND } from '../data/site'
import { STATS, VALUES } from '../data/content'
import usePageMeta from '../lib/usePageMeta'

const PRINCIPLES = [
  {
    icon: Leaf,
    title: 'Taste comes first',
    body: 'We pay attention to the taste as much as the decoration. If you have ingredient questions, just ask.',
  },
  {
    icon: Timer,
    title: 'Made close to your date',
    body: 'Tell us the date you have in mind and we will help you plan when to order.',
  },
  {
    icon: HeartHandshake,
    title: 'Designed with you',
    body: 'Bring us your ideas or a reference photo and we can work through the design together.',
  },
  {
    icon: Award,
    title: 'Finished by hand',
    body: 'From the colours to the message on top, small details make a cake feel personal.',
  },
]

const TIMELINE = [
  { year: '01', title: 'Tell us what you have in mind', body: 'The occasion, your date and any pictures you would like us to see.' },
  { year: '02', title: 'Choose your cake', body: 'We talk through flavours, sizes and details before confirming the order.' },
  { year: '03', title: 'Into the kitchen', body: 'Your order is prepared and finished for your chosen date.' },
  { year: '04', title: 'Time to share', body: 'Arrange collection or delivery in Kigali, then enjoy it with your people.' },
]

export default function About() {
  usePageMeta()

  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title={
          <>
            Cakes for the moments <span className="italic text-gradient-gold">you share</span>
          </>
        }
        lead={BRAND.description}
        crumbs={[{ label: 'Our story' }]}
      />

      <Section className="bg-cream">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-md rounded-none border border-caramel/25 bg-gradient-to-br from-blush/70 to-porcelain p-8 shadow-soft"
            >
              <BrandLogo className="aspect-square w-full !rounded-none" />
            </motion.div>
          </div>

          <div>
            <SectionHeading
              eyebrow={`From our kitchen in ${BRAND.city}`}
              title="We believe a cake should taste as good as it looks"
              lead="The best part of a celebration is gathering everyone around the table. We like making the cake that brings them there."
            />

            <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-cocoa/70">
              <p>
                We make cakes, cupcakes and sweet treats here in Kigali. Every order starts with
                a conversation about what you like, who you are sharing it with and the
                occasion you have in mind.
              </p>
              <p>
                It can be a birthday, a wedding or simply a box of something sweet to take home.
                We will help you choose the flavour, size and finish that feel right.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-5 border-t border-caramel/25 pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-[1.7rem] leading-none text-espresso">{stat.value}</p>
                  <p className="mt-2 text-[0.72rem] uppercase tracking-[0.12em] text-cocoa/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ------------------------------------------------ principles */}
      <Section className="bg-blush/45">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="What matters to us"
            title="Care in every order"
          />
          <Flourish className="mt-8" />

          <div className="mt-14 grid border-t border-espresso/12 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal
                  key={p.title}
                  delay={i * 0.08}
                  className={[
                    'border-b border-espresso/12 py-9 sm:pr-8 lg:border-b-0',
                    i % 2 === 1 ? 'sm:border-l sm:pl-8' : '',
                    i > 0 ? 'lg:border-l lg:pl-8' : '',
                  ].join(' ')}
                >
                  <Icon size={20} strokeWidth={1.3} className="text-caramel" aria-hidden="true" />
                  <h3 className="mt-6 font-sans text-[0.72rem] font-medium uppercase tracking-[0.18em] text-espresso">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-cocoa/75">{p.body}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------- timeline */}
      <Section className="bg-cream">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Ordering from us"
            title="From the first message to the last slice"
          />

          <div className="relative mx-auto mt-14 max-w-3xl">
            <div
              aria-hidden="true"
              className="absolute left-[4.4rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-caramel/60 via-caramel/30 to-transparent sm:block"
            />
            <ol className="space-y-10">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.08} as="li" className="relative flex gap-6">
                  <div className="hidden w-14 shrink-0 pt-1 text-right sm:block">
                    <span className="font-display text-[1.05rem] text-caramel">{t.year}</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-2 hidden h-3 w-3 shrink-0 rounded-full bg-caramel ring-4 ring-cream sm:block"
                  />
                  <div className="flex-1">
                    <span className="font-display text-[1.05rem] text-caramel sm:hidden">{t.year}</span>
                    <h3 className="font-display text-[1.3rem] text-espresso">{t.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-cocoa/65">{t.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------- values */}
      <Section className="border-t border-espresso/10 bg-cream">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="eyebrow text-caramel">{BRAND.script}</p>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-light leading-[1.1] text-espresso">
              Made with you <span className="italic text-caramel">in mind</span>
            </h2>
            <p className="mt-6 max-w-md font-display text-[1.1rem] font-light leading-[1.7] text-cocoa/85">
              Here is what matters to us when we make something for you.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/creations">See the menu</Button>
              <Button to="/contact" variant="outline">
                Talk to us
              </Button>
            </div>
          </div>

          <ul className="border-b border-espresso/12 lg:col-span-6 lg:col-start-7">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} as="li">
                <div className="grid gap-1 border-t border-espresso/12 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                  <h3 className="font-display text-[1.2rem] font-light text-espresso">{v.title}</h3>
                  <p className="text-[0.9rem] leading-relaxed text-cocoa/75">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <ProcessSection />
      <CtaBanner />
    </>
  )
}
