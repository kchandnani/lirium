/* The three questions an auditor asks about any agent, answered the usual
   way and the way we set it up. Ruled rows, read across. */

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

function Cell({ big, note, strong }: { big: string; note: string; strong?: boolean }) {
  return (
    <div>
      <p className={`text-[18px] leading-snug ${strong ? 'font-medium text-ink' : 'text-steel'}`}>
        {big}
      </p>
      <p className="mt-1 text-[14px] text-steel">{note}</p>
    </div>
  )
}

export function BeforeAfter() {
  return (
    <div>
      <div className="hidden grid-cols-12 gap-6 pb-3 text-[14px] md:grid">
        <span className="col-span-3" />
        <span className="col-span-4 text-steel">The usual setup</span>
        <span className="col-span-5 font-medium text-verdigris">With Lirium</span>
      </div>
      {ROWS.map((row) => (
        <div
          key={row.label}
          className="grid gap-3 border-t border-[#cfc9b6] py-5 md:grid-cols-12 md:gap-6"
        >
          <p className="text-[14px] font-medium text-ink md:col-span-3 md:pt-1">{row.label}</p>
          <div className="md:col-span-4">
            <p className="mb-1 text-[13px] text-steel md:hidden">The usual setup</p>
            <Cell {...row.before} />
          </div>
          <div className="md:col-span-5">
            <p className="mb-1 text-[13px] font-medium text-verdigris md:hidden">With Lirium</p>
            <Cell {...row.after} strong />
          </div>
        </div>
      ))}
    </div>
  )
}
