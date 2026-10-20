import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

// Registrar componentes de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const FacturasChart = ({ activas, anuladas, duplicadas }) => {

  // DATA - Información del gráfico
  const data = {
    labels: ['Activas', 'Anuladas', 'Duplicadas'],

    datasets: [
      {
        label: 'Cantidad de facturas',
        data: [activas, anuladas, duplicadas],
        backgroundColor: [
          'rgba(37, 99, 235, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderRadius: 6
      }
    ]
  }

  // OPTIONS - Configuración del gráfico
  const options = {
    responsive: true,
    maintainAspectRatio: false,

    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    },

    plugins: {
      legend: {
        display: false
      }
    }
  }

  return (
    <section className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm mt-6">

      <h3 className="text-xl font-bold text-blue-900 mb-4">
        Estadísticas de facturas
      </h3>

      {/* Gráfico de barras */}
      <div className="relative h-64 sm:h-80">
        <Bar data={data} options={options} />
      </div>

    </section>
  )
}

export default FacturasChart