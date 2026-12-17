'use client'

import { useEffect, useRef, useState } from 'react'
import { ITEMS, RARITIES } from '@/lib/zooheist'

// Zoo Heist page widgets. Pixel art is drawn at integer scales with
// image-rendering: pixelated (the .px class in app/zooheist/zooheist.css).

const ASSET = '/zh'

export function Sprite({
  name,
  w,
  h,
  scale = 1,
  className = '',
  alt = '',
}: {
  name: string
  w: number
  h: number
  scale?: number
  className?: string
  alt?: string
}) {
  return (
    <img
      src={`${ASSET}/${name}.png`}
      width={w * scale}
      height={h * scale}
      alt={alt}
      className={`px ${className}`}
      draggable={false}
    />
  )
}

/* ---------------- Sound: off by default, one shared switch ---------------- */

const THEME_SAMPLES = 1512000 // exact loop length at 44.1 kHz (34.29 s)
let ctx: AudioContext | null = null
let themeBuf: AudioBuffer | null = null
let themeNode: AudioBufferSourceNode | null = null
let soundOn = false
const listeners = new Set<(on: boolean) => void>()

async function loadBuffer(url: string) {
  const res = await fetch(url)
  return ctx!.decodeAudioData(await res.arrayBuffer())
}

async function setSound(on: boolean) {
  soundOn = on
  listeners.forEach((fn) => fn(on))
  if (on) {
    ctx ??= new AudioContext()
    await ctx.resume()
    themeBuf ??= await loadBuffer(`${ASSET}/theme.mp3`)
    if (!soundOn || themeNode) return
    const gain = ctx.createGain()
    gain.gain.value = 0.55
    gain.connect(ctx.destination)
    themeNode = ctx.createBufferSource()
    themeNode.buffer = themeBuf
    themeNode.loop = true
    themeNode.loopStart = 0
    themeNode.loopEnd = Math.min(themeBuf.duration, THEME_SAMPLES / 44100)
    themeNode.connect(gain)
    themeNode.start()
  } else {
    themeNode?.stop()
    themeNode = null
  }
}

async function playCue(name: string) {
  if (!soundOn || !ctx) return
  const buf = await loadBuffer(`${ASSET}/${name}.mp3`)
  const src = ctx.createBufferSource()
  src.buffer = buf
  src.connect(ctx.destination)
  src.start()
}

export function SoundToggle() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    listeners.add(setOn)
    return () => {
      listeners.delete(setOn)
    }
  }, [])
  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      className="inline-flex items-center gap-2.5 rounded-[3px] border border-dark-line px-4 py-[0.65rem] text-[14px] text-paper transition-colors duration-150 hover:border-paper/40"
    >
      <span
        aria-hidden="true"
        className={`zh-eq ${on ? 'is-on' : ''}`}
      >
        <i />
        <i />
        <i />
      </span>
      {on ? 'Sound on' : 'Play the theme'}
    </button>
  )
}

/* ---------------- Phone mock: island + Lock Screen ---------------- */

const JOB = 2 * 3600

function clock(s: number) {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export function IslandDemo() {
  const [left, setLeft] = useState(6432)
  const [expanded, setExpanded] = useState(true)
  const [frame, setFrame] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = setInterval(() => setLeft((l) => (l <= 1 ? JOB : l - 1)), 1000)
    const timers: ReturnType<typeof setInterval>[] = [tick]
    if (!reduced) {
      timers.push(setInterval(() => setFrame((f) => 1 - f), 480))
      timers.push(setInterval(() => setExpanded((e) => !e), 4600))
    }
    return () => timers.forEach(clearInterval)
  }, [])

  const pct = ((JOB - left) / JOB) * 100
  const walk = frame ? 'hero-tiptoe' : 'hero-sneak'

  return (
    <div
      className="relative mx-auto h-[600px] w-[296px] rounded-[54px] bg-[#050505] p-[9px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
      role="img"
      aria-label="An iPhone Lock Screen. The Dynamic Island shows the red panda on a two-hour Pawnbroker job with the countdown running."
    >
      <div className="relative h-full w-full overflow-hidden rounded-[46px] bg-[#0c0b14]">
        {/* wallpaper: the current district, blurred */}
        <img
          src={`${ASSET}/district-2-pawnbroker.png`}
          alt=""
          className="px absolute inset-0 h-full w-full scale-[1.25] object-cover opacity-60 blur-[7px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />

        {/* status bar */}
        <div className="absolute top-[18px] left-[26px] text-[13px] font-semibold text-white">
          9:41
        </div>
        <div className="absolute top-[19px] right-[26px] flex items-center gap-1.5">
          <span className="h-[10px] w-[16px] rounded-[2px] border border-white/70 p-[1px]">
            <span className="block h-full w-[70%] rounded-[1px] bg-white" />
          </span>
        </div>

        {/* Dynamic Island */}
        <div
          className="zh-island absolute top-[10px] left-1/2 -translate-x-1/2 bg-black"
          style={{
            width: expanded ? 262 : 150,
            height: expanded ? 122 : 36,
            borderRadius: expanded ? 42 : 18,
          }}
        >
          {/* compact */}
          <div
            className={`absolute inset-0 flex items-center justify-between px-[8px] transition-opacity duration-200 ${
              expanded ? 'opacity-0' : 'opacity-100 delay-300'
            }`}
          >
            <Sprite name="hero-sneak" w={40} h={39} scale={0.7} className="-mb-1" />
            <span className="text-[13px] font-semibold tabular-nums text-[#F2AA34]">
              {clock(left)}
            </span>
          </div>
          {/* expanded */}
          <div
            className={`absolute inset-0 flex items-center gap-3 px-[18px] transition-opacity duration-200 ${
              expanded ? 'opacity-100 delay-300' : 'opacity-0'
            }`}
          >
            <div className="flex h-[64px] w-[64px] shrink-0 items-end justify-center">
              <Sprite name={walk} w={frame ? 41 : 40} h={39} scale={1.5} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] text-white/55">Pawnbroker · 2h job</p>
              <p className="text-[26px] leading-[1.1] font-semibold tabular-nums text-white">
                {clock(left)}
              </p>
              <div className="mt-2 h-[4px] overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#F2AA34] transition-[width] duration-1000 ease-linear"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-white/55">
                <span className="tabular-nums">Bag {Math.min(17, Math.floor(pct / 5.9))} / 17</span>
                <span className="rounded-full bg-white/12 px-2 py-[2px] text-white/85">
                  Bribe
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lock Screen clock */}
        <div className="absolute top-[150px] w-full text-center text-white">
          <p className="text-[15px] font-medium text-white/80">Thursday, December 17</p>
          <p className="mt-0.5 text-[80px] leading-none font-semibold tracking-[-0.02em] text-white/90">
            9:41
          </p>
        </div>

        {/* Lock Screen Live Activity */}
        <div className="absolute right-[12px] bottom-[34px] left-[12px] flex items-center gap-3 rounded-[24px] bg-black/55 p-3 backdrop-blur-md">
          <div className="relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[12px]">
            <Sprite
              name="district-2-pawnbroker"
              w={80}
              h={80}
              scale={0.8}
              className="absolute inset-0"
            />
            <Sprite
              name="hero-dig"
              w={42}
              h={35}
              scale={0.8}
              className="absolute bottom-[3px] left-[14px]"
            />
          </div>
          <div className="min-w-0 flex-1 text-white">
            <p className="text-[12px] text-white/60">Zoo Heist</p>
            <p className="text-[15px] leading-tight font-semibold">Cracking the back room</p>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-[4px] flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#F2AA34] transition-[width] duration-1000 ease-linear"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-[12px] tabular-nums text-white/70">{clock(left)}</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[9px] left-1/2 h-[5px] w-[110px] -translate-x-1/2 rounded-full bg-white/80" />
      </div>
    </div>
  )
}

/* ---------------- Open a bag: the real drop table ---------------- */

export function ItemSprite({
  index,
  rarity,
  scale,
}: {
  index: number
  rarity: string
  scale: number
}) {
  return (
    <span
      aria-hidden="true"
      className="px inline-block"
      style={{
        width: 38 * scale,
        height: 34 * scale,
        backgroundImage: `url(${ASSET}/items-${rarity}.png)`,
        backgroundSize: `${38 * 12 * scale}px ${34 * scale}px`,
        backgroundPosition: `-${index * 38 * scale}px 0`,
      }}
    />
  )
}

export function LootRoll() {
  const [pull, setPull] = useState<{ item: number; r: number } | null>(null)
  const [count, setCount] = useState(0)
  const [best, setBest] = useState(-1)
  const [shake, setShake] = useState(0)
  const live = useRef<HTMLParagraphElement>(null)

  function open() {
    const roll = Math.random() * 100
    const r = RARITIES.findIndex((x) => roll < x.cut)
    const item = Math.floor(Math.random() * ITEMS.length)
    setPull({ item, r })
    setCount((c) => c + 1)
    setBest((b) => Math.max(b, r))
    setShake((s) => s + 1)
    playCue(`loot-${RARITIES[r].key}`)
  }

  const rar = pull ? RARITIES[pull.r] : null

  return (
    <div className="rounded-[14px] border border-dark-line bg-black/30 p-6 md:p-8">
      <div className="flex min-h-[190px] flex-col items-center justify-center text-center">
        <div key={shake} className={pull ? 'zh-pop' : ''}>
          {pull ? (
            <ItemSprite index={pull.item} rarity={rar!.key} scale={4} />
          ) : (
            <Sprite name="hero-loot" w={40} h={39} scale={3} alt="" />
          )}
        </div>
        <p
          ref={live}
          aria-live="polite"
          className="mt-4 min-h-[44px] text-[15px] text-dark-muted"
        >
          {pull ? (
            <>
              <span style={{ color: rar!.color }} className="font-medium">
                {rar!.label}
              </span>{' '}
              <span className="text-paper">{ITEMS[pull.item]}</span>
              <br />
              <span className="text-[13px]">
                {count} {count === 1 ? 'bag' : 'bags'} opened · best:{' '}
                <span style={{ color: RARITIES[best].color }}>{RARITIES[best].label}</span>
              </span>
            </>
          ) : (
            'He’s back. The bag is on the table.'
          )}
        </p>
      </div>
      <div className="mt-4 flex justify-center">
        <button type="button" onClick={open} className="pill pill-light">
          {pull ? 'Open another' : 'Open the bag'} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  )
}
