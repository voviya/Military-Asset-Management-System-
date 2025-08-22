import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardChart = ({ metrics }) => {
  const chartData = {
    labels: ['Opening Balance', 'Purchases', 'Transfers In', 'Transfers Out', 'Closing Balance'],
    datasets: [
      {
        label: 'Asset Quantities',
        data: [
          metrics.openingBalance,
          metrics.purchases,
          metrics.transfersIn,
          metrics.transfersOut,
          metrics.closingBalance
        ],
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',  // Opening Balance
          'rgba(54, 162, 235, 0.6)',   // Purchases
          'rgba(75, 192, 192, 0.6)',   // Transfers In
          'rgba(255, 99, 132, 0.6)',   // Transfers Out
          'rgba(153, 102, 255, 0.6)'   // Closing Balance
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Asset Movement Summary'
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y.toLocaleString();
            }
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="chart-container card">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
};

export default DashboardChart;
