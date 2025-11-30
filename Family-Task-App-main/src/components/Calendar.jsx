import React, { useMemo, useState } from 'react'
import dayjs from 'dayjs'
import clsx from 'clsx'

const weekdayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function Calendar({
  initialDate = dayjs(),
  value,
  onChange,
  className,
}) {
  const [cursor, setCursor] = useState(initialDate.startOf('month'))

  const monthMatrix = useMemo(() => {
    // Build a 6x7 matrix of dates covering the month view
    const startOfMonth = cursor.startOf('month')
    const startDay = startOfMonth.day() // 0-6 (Sun-Sat)
    const gridStart = startOfMonth.subtract(startDay, 'day')

    return Array.from({ length: 6 }, (_, week) =>
      Array.from({ length: 7 }, (_, dow) => gridStart.add(week * 7 + dow, 'day'))
    )
  }, [cursor])

  const isSameDay = (a, b) => a && b && a.isSame(b, 'day')

  const today = dayjs()

  return (
    <div className={clsx('w-full', className)}>
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold text-lg">{cursor.format('MMMM YYYY')}</div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost px-3 py-1.5" onClick={() => setCursor(c => c.subtract(1, 'month'))}>&lt;</button>
          <button className="btn-ghost px-3 py-1.5" onClick={() => setCursor(dayjs().startOf('month'))}>Today</button>
          <button className="btn-ghost px-3 py-1.5" onClick={() => setCursor(c => c.add(1, 'month'))}>&gt;</button>
        </div>
      </div>

      {/* Weekday Headings */}
      <div className="grid grid-cols-7 text-xs text-neutral-500 dark:text-neutral-400 mb-1">
        {weekdayShort.map((w) => (
          <div key={w} className="py-1 text-center">{w}</div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {monthMatrix.flat().map((d) => {
          const inMonth = d.isSame(cursor, 'month')
          const isToday = d.isSame(today, 'day')
          const selected = value ? isSameDay(d, value) : false
          return (
            <button
              key={d.format('YYYY-MM-DD')}
              className={clsx(
                'aspect-square rounded-lg text-sm flex items-center justify-center transition',
                'border',
                inMonth ? 'border-white/60 bg-white/80 dark:bg-slate-800 dark:border-slate-700' : 'border-transparent bg-neutral-100/60 text-neutral-400 dark:bg-slate-800/40 dark:text-neutral-500',
                isToday && 'ring-2 ring-sky-300/60 dark:ring-sky-500/40',
                selected && 'bg-gradient-to-r from-fuchsia-500 via-brand-500 to-sky-500 text-white border-transparent'
              )}
              onClick={() => onChange?.(d)}
              aria-label={d.format('dddd, MMM D, YYYY')}
            >
              {d.date()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
