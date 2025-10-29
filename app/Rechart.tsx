"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

// Custom plugin to draw vertical lines connecting dots to months
const verticalLinePlugin = {
  id: "verticalLinePlugin",
  afterDatasetsDraw(chart: any) {
    const { ctx, data, chartArea: { top, bottom }, scales: { x, y } } = chart;

    ctx.save();

    // Draw vertical lines
    data.datasets[0].data.forEach((value: number, index: number) => {
      const xPos = x.getPixelForValue(data.labels[index]);
      const yPos = y.getPixelForValue(value);

      // Draw dashed vertical line
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'; // Match main line color with lower opacity
      ctx.lineWidth = 1;
      ctx.moveTo(xPos, yPos);
      ctx.lineTo(xPos, bottom);
      ctx.stroke();

      // Draw solid line near the dot
      ctx.beginPath();
      ctx.setLineDash([]); // Solid line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'; // Exact same color as the main line
      ctx.lineWidth = 2;
      ctx.moveTo(xPos, yPos);
      ctx.lineTo(xPos, yPos + 20); // Short solid line under dot
      ctx.stroke();
    });

    ctx.restore();
  }
};

export default function WeightLossChart() {
  const data = {
    labels: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5"],
    datasets: [
      {
        label: "Weight Loss Progress",
        data: [100, 85, 70, 60, 55],
        borderColor: "rgba(255, 255, 255, 0.9)",
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "rgba(255, 255, 255, 0.2)");
          gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "white",
        pointBorderColor: "white",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "rgba(255,255,255,0.6)" },
        border: { display: false }
      },
      y: {
        display: false, // Hide y-axis completely
        grid: { display: false },
        border: { display: false }
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(20,20,20,0.95)",
        titleColor: "#ffffff",
        bodyColor: "#ffffff",
        padding: 12,
        displayColors: false,
        callbacks: {
          label: function(context: any) {
            return `${context.parsed.y}kg`;
          }
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'nearest' as const,
    },
  };

  return (
    <div className="py-16 px-4 sm:px-20">
      {/* Header + Text Section */}
      <div className="flex flex-col sm:flex-row gap-5 sm:justify-between text-[#dcdcdc]">
        <h1 className="italic text-2xl sm:text-4xl">
          Lose up to 15% of <br /> your weight
        </h1>
        <span>
          <p className="text-[#a0a0a0]">
            People lost an average of 12% (up to 15%)
            <br />
            body weight in a year clinical study of wegovy*.
          </p>
          <button className="bg-[#fd5c2a] text-sm mt-3 text-[#641a11] py-2 px-5 rounded-full">
            Get Started
          </button>
        </span>
      </div>

      {/* Chart Section */}
      <div className="w-full h-64 md:h-80 bg-black rounded-lg p-4 mt-10">
        <Line data={data} options={options} plugins={[verticalLinePlugin]} />
      </div>
    </div>
  );
}
