import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

// Chart.js registrations (required)
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const AdminDashboardMenu = () => {
  // =========================
  // 🔧 STATIC DEMO VALUES ONLY
  // =========================
  const TOTAL_STUDENTS = 13;
  const TOTAL_FACULTY = 13;
  const SCHEDULED_CLASSES = 8;       // <- इथे non-zero static value
  const TOTAL_ATTENDANCE = 22;       // <- तुमचा static total

  const PRESENT_TODAY = 90;
  const ABSENT_TODAY = 30;
  const LOW_ATTENDANCE = 13;

  // 12 महिन्यांचे static attendance (graph साठी)
  const monthlyAttendance = [
    0, 0, 0, 0, 0, 0, 0, 87, 0, 0, 0, 0,
  ];
  const monthLabels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // "Monthly Attendance" कार्डमध्ये current month चं value दाखवायचं
  const currentMonthIndex = new Date().getMonth();        // 0..11
  const currentMonthAttendance = monthlyAttendance[currentMonthIndex];

  // ===== Doughnut (Today's Attendance)
  const donutData = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [PRESENT_TODAY, ABSENT_TODAY],
        backgroundColor: ["#34d399", "#f87171"],
        borderColor: "#0f172a",
        borderWidth: 3,
      },
    ],
  };
  const donutOptions = {
    cutout: "70%",
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: "#e5e7eb", font: { size: 14 } },
      },
    },
  };

  // ===== Bar (Monthly Attendance)
  const barData = {
    labels: monthLabels,
    datasets: [
      {
        label: "Attendance",
        data: monthlyAttendance,
        backgroundColor: "#60a5fa",
        borderRadius: 10,
        barThickness: 28,
      },
    ],
  };
  const barOptions = {
    plugins: { legend: { labels: { color: "#cbd5e1" } } },
    scales: {
      x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.05)" } },
      y: {
        min: 0,
        max: 120,
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <div className="text-white min-h-screen p-4 md:p-8 bg-gradient-to-br from-[#1a1a2e] to-[#16213e]">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-cyan-300 tracking-wide">Admin Dashboard</h2>
        <p className="text-gray-400">Insightful overview of the system</p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">
        <StatCard title="Total Students" value={TOTAL_STUDENTS} />
        <StatCard title="Total Faculty" value={TOTAL_FACULTY} />
        <StatCard title="Scheduled Classes" value={SCHEDULED_CLASSES} />
        <StatCard title="Total Attendance" value={TOTAL_ATTENDANCE} />
        <StatCard title="Monthly Attendance" value={currentMonthAttendance} subtitle={`for ${monthLabels[currentMonthIndex]}`} />
      </div>

      {/* Today mini-cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <InfoCard title="Present Today" value={PRESENT_TODAY} color="cyan" />
        <InfoCard title="Absent Today" value={ABSENT_TODAY} color="red" />
        <InfoCard title="Low Attendance" value={LOW_ATTENDANCE} color="yellow" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#1F1F2C]/50 rounded-2xl p-6 shadow-2xl border border-[#2D3748] backdrop-blur-md">
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">Today's Attendance</h3>
          <div className="flex justify-center">
            <div style={{ width: "250px", height: "250px" }}>
              <Doughnut data={donutData} options={donutOptions} />
            </div>
          </div>
        </div>

        <div className="bg-[#1F1F2C]/50 rounded-2xl p-6 shadow-2xl border border-[#2D3748] backdrop-blur-md">
          <h3 className="text-xl font-semibold mb-4 text-cyan-400">Monthly Attendance</h3>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  );
};

// Small components (no external UI lib)
const StatCard = ({ title, value, subtitle }) => (
  <div className="bg-[#2D3748]/60 rounded-2xl p-6 shadow-lg hover:shadow-xl transition backdrop-blur-md border border-gray-600 hover:scale-[1.03]">
    <p className="text-sm text-gray-300">{title}</p>
    <h2 className="text-2xl font-bold mt-1 text-white">{value}</h2>
    {subtitle ? <p className="text-xs text-gray-400 mt-1">{subtitle}</p> : null}
  </div>
);

const InfoCard = ({ title, value, color }) => {
  const colors = {
    cyan: "text-cyan-300 bg-cyan-900/20",
    red: "text-red-400 bg-red-900/20",
    yellow: "text-yellow-300 bg-yellow-900/20",
  };
  return (
    <div className={`rounded-2xl p-6 shadow-md hover:shadow-2xl transition backdrop-blur-md border border-gray-700 hover:scale-[1.03] ${colors[color]}`}>
      <p className="text-sm">{title}</p>
      <h2 className="text-2xl font-semibold mt-1">{value}</h2>
    </div>
  );
};

export default AdminDashboardMenu;