import { useState } from 'react'
import { recentMeals, mealSuggestions } from '../data/mock'
export default function Meals() {
  const [meal, setMeal] = useState({ name: '', notes: '' })
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Meal Planner</h2>
        <p className="text-neutral-500">Plan meals and track recent dishes</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recently Cooked */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold mb-3">Recently Cooked</h3>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {recentMeals.map((m) => (
              <div key={m.id} className="card p-4">
                <img src={m.image} alt={m.name} className="w-full h-32 object-cover rounded-lg" />
                <div className="mt-3 font-medium">{m.name}</div>
                <div className="text-sm text-neutral-500">{m.when}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Suggestions */}
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-semibold mb-2">What should I cook today?</h3>
            <ul className="list-disc pl-5 text-neutral-700 space-y-1">
              {mealSuggestions.map((s, i) => (<li key={i}>{s}</li>))}
            </ul>
          </div>
          <div className="card p-4">
            <h3 className="font-semibold mb-2">Add a Meal</h3>
            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); alert('Meal saved (demo)') }}>
              <input className="input" placeholder="Meal name" value={meal.name} onChange={e=>setMeal(m=>({...m,name:e.target.value}))} />
              <textarea className="input min-h-[80px]" placeholder="Notes" value={meal.notes} onChange={e=>setMeal(m=>({...m,notes:e.target.value}))} />
              <div className="flex justify-end"><button className="btn-primary">Save</button></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
