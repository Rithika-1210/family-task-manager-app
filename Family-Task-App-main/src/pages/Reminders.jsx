import { useState } from 'react'
import Toggle from '../components/Toggle'
import Calendar from '../components/Calendar'
import dayjs from 'dayjs'

export default function Reminders() {
  const [enabled, setEnabled] = useState(true)
  const [push, setPush] = useState(false)
  const [date, setDate] = useState(dayjs())

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Reminders</h2>
        <p className="text-neutral-500 dark:text-neutral-300">Configure how and when you want to be reminded</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <Toggle id="rem-toggle" checked={enabled} onChange={setEnabled} label="Enable Reminders" description="Turn on to receive reminder notifications" />
          <Toggle id="push-toggle" checked={push} onChange={setPush} label="Enable Push Notifications" description="Allow browser notifications for tasks and events" />
          <div>
            <label className="label">Default Reminder Time</label>
            <input type="time" className="input" defaultValue="09:00" />
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-300">Selected date: <span className="font-semibold">{date.format('ddd, MMM D, YYYY')}</span></div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold mb-4">Calendar</h3>
          <Calendar value={date} onChange={setDate} />
        </div>
      </div>
    </div>
  )
}
