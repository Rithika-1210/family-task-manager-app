import { Bar, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

export function BarChartCard({ title, labels, values, colors }) {
  const data = {
    labels,
    datasets: [{
      label: title,
      data: values,
      backgroundColor: colors || '#93c7ff',
      borderRadius: 8,
    }]
  }
  const options = {
    responsive: true,
    plugins: { legend: { display: false }},
    scales: { y: { grid: { color: 'rgba(0,0,0,0.06)' }}, x: { grid: { display: false } } }
  }
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">{title}</h3>
      <Bar data={data} options={options} height={120} />
    </div>
  )
}

export function PieChartCard({ title, labels, values, colors }) {
  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: colors || ['#93c7ff', '#c7f0db', '#ffd8b5', '#f7c6d8'],
      borderWidth: 0,
    }]
  }
  const options = { responsive: true, plugins: { legend: { position: 'bottom' } } }
  return (
    <div className="card p-4">
      <h3 className="font-semibold mb-3">{title}</h3>
      <Pie data={data} options={options} />
    </div>
  )
}
