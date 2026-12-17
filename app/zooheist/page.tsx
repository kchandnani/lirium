import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Reveal } from '@/components/reveal'
import {
  IslandDemo,
  ItemSprite,
  LootRoll,
  SoundToggle,
  Sprite,
} from '@/components/zooheist'
import { strings } from '@/lib/strings'
import { RARITIES } from '@/lib/zooheist'
import './zooheist.css'

const silkscreen = localFont({
  src: [
    { path: './fonts/silkscreen-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/silkscreen-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-silkscreen',
  display: 'swap',
})

const TITLE = 'Zoo Heist — a tiny burglar for your Dynamic Island'
const DESCRIPTION =
  'A red panda burglar lives at the top of your iPhone. Send him on a job, put your phone away, and he comes back with a bag of loot. Coming to iPhone from Lirium.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/zooheist' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://lirium.ai/zooheist',
    siteName: 'Lirium',
    images: [{ url: '/zh/og.png', width: 1200, height: 630, alt: 'Zoo Heist' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/zh/og.png'],
  },
}

const GOLD = '#F2AA34'

// Structured data so search engines read this page as a game, not a generic
// page. No offers or release date until it is on the App Store.
const gameJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Zoo Heist',
  url: 'https://lirium.ai/zooheist',
  description: DESCRIPTION,
  image: 'https://lirium.ai/zh/og.png',
  genre: ['Idle game', 'Heist'],
  gamePlatform: 'iPhone',
  operatingSystem: 'iOS',
  applicationCategory: 'GameApplication',
  keywords: 'Dynamic Island game, Live Activities game, idle game, iPhone',
  author: { '@type': 'Organization', name: 'Lirium', url: 'https://lirium.ai' },
  publisher: { '@type': 'Organization', name: 'Lirium', url: 'https://lirium.ai' },
  subjectOf: {
    '@type': 'BlogPosting',
    url: 'https://lirium.ai/blog/dynamic-island-games',
  },
}
const LAUNCH_MAIL = `mailto:${strings.contact.email}?subject=${encodeURIComponent(
  'Zoo Heist launch list'
)}&body=${encodeURIComponent('Tell me when Zoo Heist is out.')}`

const STEPS = [
  {
    sprite: { name: 'hero-sneak', w: 40, h: 39 },
    title: 'Send him on a job',
    body: 'Five minutes, half an hour, two hours, or overnight. Longer jobs come back with heavier bags.',
  },
  {
    sprite: { name: 'hero-sleep', w: 38, h: 30 },
    title: 'Put your phone away',
    body: 'He works from the Dynamic Island and your Lock Screen, countdown and all. The app doesn’t need to be open.',
  },
  {
    sprite: { name: 'hero-cheer', w: 43, h: 41 },
    title: 'Open the bag',
    body: 'Every item rolls its own rarity. The odds are printed in the game, and they’re the real ones.',
  },
]

const DISTRICTS = [
  'Corner Shop',
  'Pawnbroker',
  'Jeweller’s',
  'Savings Bank',
  'Vault',
  'Museum',
  'Airport',
  'Casino',
]
const DISTRICT_FILES = [
  'corner-shop',
  'pawnbroker',
  'jewellers',
  'savings-bank',
  'vault',
  'museum',
  'airport',
  'casino',
]

export default function ZooHeist() {
  return (
    <div className={silkscreen.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameJsonLd) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />

      <main id="main">
        {/* Hero */}
        <section className="mx-auto max-w-[1200px] px-4 pt-4 pb-20 md:px-6 md:pt-8">
          <div className="hero-fade relative overflow-hidden rounded-[16px] bg-dark text-paper">
            <div className="relative grid items-center gap-14 p-8 md:grid-cols-12 md:gap-8 md:p-14">
              <div className="md:col-span-6">
                <p className="zh-pixel text-[13px] text-dark-muted">A Lirium game</p>
                <h1 className="zh-pixel mt-5 text-[64px] font-bold md:text-[96px]">
                  Zoo
                  <br />
                  <span style={{ color: GOLD }}>Heist</span>
                </h1>
                <p className="display mt-8 max-w-[18ch] text-[30px] md:text-[40px]">
                  A tiny burglar who lives at the top of your phone.
                </p>
                <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.7] text-dark-muted">
                  Most idle games want you staring at them. This one works while
                  you don’t. Send the red panda on a job, go about your day, and
                  he comes back with a bag of loot.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={LAUNCH_MAIL} className="pill pill-light">
                    Get the launch email <span aria-hidden="true">↗</span>
                  </a>
                  <SoundToggle />
                </div>
              </div>
              <div className="md:col-span-6">
                <IslandDemo />
              </div>
            </div>
            <div className="relative flex flex-col gap-2 border-t border-dark-line px-8 py-5 text-[13px] text-dark-muted md:flex-row md:justify-between md:px-14">
              <span>Coming to iPhone</span>
              <span>Dynamic Island and Lock Screen</span>
              <span>Odds shown in the game</span>
            </div>
          </div>
        </section>

        {/* How it plays */}
        <section className="bg-band">
          <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
            <Reveal>
              <p className="eyebrow">How it plays</p>
              <h2 className="display mt-4 text-[40px] md:text-[64px]">
                Three taps, then <span className="text-verdigris">nothing</span>
              </h2>
            </Reveal>
            <Reveal>
              <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-3">
                {STEPS.map((step, i) => (
                  <article key={step.title} className="border-t border-[#cfc9b6] pt-6">
                    <div className="flex h-[96px] items-end">
                      <Sprite {...step.sprite} scale={2} alt="" />
                    </div>
                    <p className="mono-label mt-6 text-steel">0{i + 1}</p>
                    <h3 className="display mt-1 text-[24px] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[36ch] text-[15px] text-steel">{step.body}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Loot */}
        <section className="bg-dark text-paper">
          <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
            <div className="md:grid md:grid-cols-12 md:gap-12">
              <div className="md:col-span-6">
                <Reveal>
                  <p className="eyebrow text-dark-muted">The loot</p>
                  <h2 className="display mt-4 text-[40px] md:text-[64px]">
                    Same crowbar, <span style={{ color: GOLD }}>different</span> night
                  </h2>
                  <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.7] text-dark-muted">
                    Twelve pieces of kit, five rarities each. A grey crowbar is a
                    crowbar. A gold one is a story. Fence four of a kind into
                    one better piece, all the way up to Epic. Legendary you
                    have to find.
                  </p>
                  <div className="mt-8">
                    {RARITIES.map((r, i) => (
                      <div
                        key={r.key}
                        className="grid grid-cols-[56px_1fr_auto] items-center border-t border-dark-line py-2.5 text-[14px]"
                      >
                        <ItemSprite index={4} rarity={r.key} scale={1} />
                        <span style={{ color: r.color }}>{r.label}</span>
                        <span className="mono-label text-paper/85">{r.odds}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
              <div className="mt-12 md:col-span-6 md:mt-0">
                <Reveal>
                  <LootRoll />
                  <p className="mt-4 text-center text-[13px] text-dark-muted">
                    Uses the game’s real drop table. Legendary is 1 in 5,000.
                  </p>
                  <p className="mt-2 text-center text-[13px] text-dark-muted">
                    <Link
                      href="/blog/dynamic-island-games"
                      className="text-paper underline decoration-1 underline-offset-4"
                    >
                      How a game fits in the Dynamic Island
                    </Link>
                  </p>
                </Reveal>
              </div>
            </div>

            <Reveal>
              <div className="mt-16 grid grid-cols-4 gap-x-4 gap-y-6 border-t border-dark-line pt-10 sm:grid-cols-6 md:grid-cols-12">
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} className="flex justify-center">
                    <ItemSprite
                      index={i}
                      rarity={RARITIES[[0, 1, 2, 0, 4, 1, 0, 3, 2, 1, 0, 2][i]].key}
                      scale={2}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Districts */}
        <section className="bg-paper">
          <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
            <Reveal>
              <p className="eyebrow">The city</p>
              <h2 className="display mt-4 max-w-[16ch] text-[40px] md:text-[64px]">
                From the corner shop to the <span className="text-amber">casino</span>
              </h2>
              <p className="mt-6 max-w-[54ch] text-[15px] text-steel">
                Eight districts, each harder to crack and better to rob. When
                the city gets too hot, skip town and start over with a
                reputation that makes every job pay more.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <div className="zh-strip mx-auto flex max-w-[1200px] snap-x gap-4 overflow-x-auto px-6 pb-20 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:pb-28">
              {DISTRICTS.map((name, i) => (
                <figure key={name} className="shrink-0 snap-start">
                  <div className="relative overflow-hidden rounded-[10px]">
                    <Sprite
                      name={`district-${i + 1}-${DISTRICT_FILES[i]}`}
                      w={80}
                      h={80}
                      scale={2}
                      className="block md:h-auto md:w-full"
                      alt={`${name} district`}
                    />
                    {i === 0 && (
                      <Sprite
                        name="hero-idle"
                        w={38}
                        h={40}
                        className="zh-bob absolute bottom-[4%] left-[27%] h-auto w-[47.5%]"
                        alt=""
                      />
                    )}
                  </div>
                  <figcaption className="mt-3 flex items-baseline gap-2 text-[14px]">
                    <span className="mono-label text-steel">{i + 1}</span>
                    <span className="font-medium">{name}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </section>
      </main>

      {/* Closer */}
      <footer className="bg-dark text-paper">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="md:grid md:grid-cols-12 md:items-end md:gap-6">
            <div className="md:col-span-8">
              <Sprite name="hero-wave" w={40} h={41} scale={3} alt="" />
              <h2 className="display mt-8 text-[40px] md:text-[64px]">
                He’s almost <span style={{ color: GOLD }}>ready</span>
              </h2>
              <p className="mt-5 max-w-[50ch] text-[15px] text-dark-muted">
                Zoo Heist is in development for iPhone. Leave your email and
                we’ll write once, on launch day.
              </p>
              <p className="mt-8">
                <a href={LAUNCH_MAIL} className="pill pill-light">
                  Get the launch email <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>
            <div className="mt-14 space-y-1 text-[14px] text-dark-muted md:col-span-4 md:mt-0 md:text-right">
              <p>
                A{' '}
                <Link href="/" className="text-paper transition-colors duration-150 hover:text-[#F2AA34]">
                  Lirium
                </Link>{' '}
                game
              </p>
              <p>{strings.contact.entity}</p>
              <p className="pt-3">
                <Link href="/privacy" className="transition-colors duration-150 hover:text-paper">
                  {strings.contact.legal.privacy}
                </Link>
                {' · '}
                <Link href="/terms" className="transition-colors duration-150 hover:text-paper">
                  {strings.contact.legal.terms}
                </Link>
                {' · '}
                {strings.contact.copyright}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
