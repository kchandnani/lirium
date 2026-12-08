'use client'

import { useState } from 'react'

/* Two states, one switch. The same three questions an auditor asks about
   any agent, answered the usual way and the way we set it up. */

const ROWS = [
  {
    label: 'Who the agent acts as',
    before: { big: 'A shared admin login', note: 'Everything it does looks like a person did it' },
    after: { big: 'Its own identity', note: 'Scoped to the one job it was given' },
  },
  {
    label: 'What it can spend',
    before: { big: 'Whatever the vendor bills', note: 'The overage shows up on next month’s invoice' },
    after: { big: 'A cap per agent', note: 'An alert before the cap, a hard stop at it' },
  },
  {
    label: 'When something goes wrong',
    before: { big: 'Nobody can say which agent', note: 'No record of what it saw or who allowed it' },
    after: { big: 'Every action on record', note: 'What it did, what it saw, who signed off' },
  },
]

function Pane({ side, active }: { side: 'before' | 'after'; active: boolean }) {
  const isBefore = side === 'before'
  return (
    <div
      aria-hidden={!active}
      className={`absolute inset-0 flex flex-col p-5 transition-opacity duration-500 ease-out md:p-8 ${
        isBefore ? 'bg-[#f1e9d6]' : 'bg-[#fbf9f2]'
      } ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <div className="flex h-6 items-center justify-between text-[14px] font-medium">
        <span className={isBefore ? 'text-[#b3452f]' : 'text-[#2f6b52]'}>
          {isBefore ? 'The usual setup' : 'With Lirium'}
        </span>
        <span className="text-steel font-normal">
          {isBefore ? 'Common today' : 'What we put in place'}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-evenly">
        {ROWS.map((row, i) => {
          const v = isBefore ? row.before : row.after
          return (
            <div
              key={row.label}
              className={`border-t py-3 md:py-4 ${
                isBefore ? 'border-[#ddd2b8]' : 'border-[#e8e3d2]'
              } transition-[opacity,transform] duration-500 ease-out md:grid md:grid-cols-12 md:items-baseline md:gap-4 ${
                active ? 'translate-y-0' : 'translate-y-2'
              }`}
              style={{ transitionDelay: active ? `${i * 70}ms` : '0ms' }}
            >
              <span className="block text-[13px] text-steel md:col-span-3 md:text-[14px]">
                {row.label}
              </span>
              <span
                className={`display mt-1 block text-[22px] md:col-span-5 md:mt-0 md:text-[28px] ${
                  isBefore ? 'text-[#b3452f]' : 'text-[#2f6b52]'
                }`}
              >
                {v.big}
              </span>
              <span className="mt-1 block text-[13px] text-steel md:col-span-4 md:mt-0">
                {v.note}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function BeforeAfter() {
  const [after, setAfter] = useState(false)

  return (
    <div>
      <div
        role="tablist"
        aria-label="The usual setup compared with Lirium"
        className="inline-flex rounded-[10px] border border-[#cfc9b6] bg-[#efeadd] p-1 text-[14px]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!after}
          onClick={() => setAfter(false)}
          className={`rounded-[6px] px-4 py-1.5 transition-colors duration-200 ${
            !after ? 'bg-ink text-paper' : 'text-steel hover:text-ink'
          }`}
        >
          The usual setup
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={after}
          onClick={() => setAfter(true)}
          className={`rounded-[6px] px-4 py-1.5 transition-colors duration-200 ${
            after ? 'bg-ink text-paper' : 'text-steel hover:text-ink'
          }`}
        >
          With Lirium
        </button>
      </div>

      <div className="relative mt-4 aspect-[4/5] overflow-hidden rounded-[12px] border border-hairline sm:aspect-[16/9] md:aspect-[2.5/1]">
        <Pane side="before" active={!after} />
        <Pane side="after" active={after} />
      </div>
    </div>
  )
}
