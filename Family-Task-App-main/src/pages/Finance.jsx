import { BarChartCard, PieChartCard } from '../components/ChartCard'

export default function Finance() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Income & Expense</h2>
        <p className="text-neutral-500">Track family finances</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <BarChartCard title="Monthly Expenses" labels={["Jan","Feb","Mar","Apr","May","Jun"]} values={[500, 620, 580, 700, 650, 720]} />
        <PieChartCard title="Expense Breakdown" labels={["Groceries","Utilities","Transport","Dining"]} values={[35, 25, 20, 20]} />
      </div>

      <div className="card p-6">
        <h3 className="font-semibold mb-4">Add Entry</h3>
        <form className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="label">Category</label>
            <select className="input">
              <option>Groceries</option>
              <option>Utilities</option>
              <option>Transport</option>
              <option>Dining</option>
              <option>Income</option>
            </select>
          </div>
          <div>
            <label className="label">Amount</label>
            <input className="input" type="number" placeholder="0.00" />
          </div>
          <div className="lg:col-span-2">
            <label className="label">Description</label>
            <input className="input" placeholder="Optional description" />
          </div>
          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button className="btn-primary">Save</button>
          </div>
        </form>
      </div>

      <div className="card p-6">
        <h3 className="font-semibold mb-4">Message-based Detection (Demo)</h3>
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-brand-50 text-brand-900 max-w-md">SMS: Paid $24.50 to SuperMart. Card xx52</div>
          <div className="p-3 rounded-lg bg-emerald-50 text-emerald-900 max-w-md">Parsed as: Category Groceries, Amount $24.50</div>
        </div>
      </div>
    </div>
  )
}
