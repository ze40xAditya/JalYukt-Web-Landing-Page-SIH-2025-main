// This directive is necessary for interactivity (onClick, onKeyDown handlers)
'use client';

import Image from 'next/image';
import Link from 'next/link';
// Importing icons from react-icons
import {
  FiDroplet,
  FiChevronDown,
  FiSearch,
  FiFigma,
  FiHome,
  FiBarChart,
  FiTool,
  FiAlertTriangle,
  FiCheckCircle,
  FiClipboard,
  FiFileText,
  FiDownload,
} from 'react-icons/fi';

// Main Page Component
export default function TransparencyPage() {
  return (
    // We use a fragment <>...</> because we have multiple root elements
    <>
      {/* Topbar / Header for the Dashboard */}
      <header className="sticky top-0 z-40 flex items-center justify-between p-4 md:p-6 bg-white/30 backdrop-blur-md border-b border-gray-200/50">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-11 h-11 bg-white rounded-lg shadow-soft">
            <Image src="/logo.jpg" alt="JalYukt Logo" width={36} height={36} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">JalYukt</h1>
            <p className="text-xs text-brand-muted text-blue-500">
              Transparency Dashboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex items-center bg-white rounded-lg shadow-soft px-3 py-2.5">
            <FiChevronDown className="text-brand-blue-500" />
            <select
              aria-label="Select district"
              className="bg-transparent outline-none font-semibold appearance-none pl-2 pr-4">
              <option>Pune</option>
              <option>Jaipur</option>
            </select>
          </div>
          <div className="hidden md:flex items-center bg-white rounded-lg shadow-soft px-3 py-2.5 gap-2">
            <FiSearch className="text-gray-400" />
            <input
              placeholder="Search village..."
              aria-label="search"
              className="outline-none w-48"
              onKeyDown={(e) => {
                if (e.key === 'Enter')
                  alert(`Searching for: ${e.target.value}`);
              }}
            />
          </div>
        </div>
      </header>

      <div className="bg-blue-800 h-1"></div>

      {/* Main Content Area */}
      <div className="bg-gradient-to-b from-blue-50 via-sky-50 to-white min-h-screen">
        {/* KPI Row */}
        <div className="flex flex-wrap justify-center gap-4 p-4 max-w-6xl mx-auto">
          <KpiCard icon={<FiHome />} label="Total Villages" value="247" />
          <KpiCard
            icon={<FiBarChart />}
            label="Avg Water Quality"
            value="8.2/10"
          />
          <KpiCard icon={<FiTool />} label="Active Pumps" value="186" />
          <KpiCard
            icon={<FiAlertTriangle />}
            label="Recent Alerts"
            value="12"
          />
        </div>

        {/* Dashboard Grid */}
        <main className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Village Overview */}
          <DashboardCard title="Village Overview">
            <p className="text-sm text-brand-muted mb-3">
              Rampur Village <br />
              <span className="font-semibold text-slate-800">
                Pune District, Maharashtra
              </span>
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <StatPill label="Population" value="2,847" />
              <StatPill label="Water Tanks" value="3" />
              <StatPill label="Pumps" value="5" />
              <StatPill label="Last Update" value="5 min ago" highlight />
            </div>
          </DashboardCard>

          {/* Tank Level */}
          <DashboardCard
            title="Water Tank Level"
            className="items-center justify-center text-center">
            <div
              className="relative w-40 h-40 rounded-full flex items-center justify-center"
              style={{
                background: `conic-gradient(#1976d2 0% 78%, #e6f2fb 78% 100%)`,
              }}>
              <div className="absolute w-[85%] h-[85%] bg-white rounded-full"></div>
              <span className="relative text-3xl font-bold text-brand-blue-700">
                78%
              </span>
            </div>
            <div className="flex items-center mt-3">
              <span className="w-2.5 h-2.5 bg-brand-success rounded-full"></span>
              <span className="font-bold text-slate-800 ml-2">Healthy</span>
            </div>
            <p className="text-xs text-brand-muted mt-1">
              Data updated 10 mins ago
            </p>
          </DashboardCard>

          {/* Pump Status */}
          <DashboardCard title="Pump Status" subtitle="● Live">
            <div className="space-y-2 mt-2">
              <PumpStatus name="Pump 1" active={true} />
              <PumpStatus name="Pump 2" active={true} />
              <PumpStatus name="Pump 3" active={false} />
            </div>
            <div className="mt-4 p-2.5 bg-blue-50 rounded-lg text-sm text-brand-muted">
              Last maintenance:{' '}
              <strong className="text-slate-700">October 14, 2025</strong>
            </div>
          </DashboardCard>

          {/* Water Quality */}
          <DashboardCard title="Water Quality">
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-brand-aqua to-brand-blue-500 text-white text-2xl">
                <FiCheckCircle />
              </div>
              <div>
                <div className="font-bold text-lg text-slate-800">Safe</div>
                <div className="text-sm text-brand-muted">
                  <p>
                    TDS Level:{' '}
                    <strong className="text-slate-700">145 ppm</strong>
                  </p>
                  <p>
                    pH Level: <strong className="text-slate-700">7.2</strong>
                  </p>
                </div>
              </div>
            </div>
            <button
              className="dashboard-btn mt-4"
              onClick={() => alert('View Report clicked')}>
              <FiFileText /> View Full Report
            </button>
          </DashboardCard>

          {/* Recent Alerts */}
          <DashboardCard title="Recent Alerts">
            <div className="space-y-2 mt-2 text-sm font-medium">
              <AlertItem
                type="warning"
                text="Pump 2 low pressure — 1 hour ago"
              />
              <AlertItem
                type="success"
                text="Tank 1 refilled successfully — Today, 8:10 AM"
              />
              <AlertItem
                type="info"
                text="Scheduled maintenance reminder — Yesterday"
              />
            </div>
            <button
              className="dashboard-btn mt-4"
              onClick={() => alert('View all alerts')}>
              View All Alerts
            </button>
          </DashboardCard>

          {/* Reports Summary */}
          <DashboardCard title="Reports Summary" subtitle="Tank Level (7 days)">
            <div className="h-20 flex items-end gap-2 mt-4">
              {/* These heights would come from data in a real app */}
              <div
                className="w-4 bg-gradient-to-t from-[#4dd0e1] to-[#1976d2] rounded-md"
                style={{ height: '40%' }}></div>
              <div
                className="w-4 bg-gradient-to-t from-[#4dd0e1] to-[#1976d2] rounded-md"
                style={{ height: '50%' }}></div>
              <div
                className="w-4 bg-gradient-to-t from-[#4dd0e1] to-[#1976d2] rounded-md"
                style={{ height: '65%' }}></div>
              <div
                className="w-4 bg-gradient-to-t from-[#4dd0e1] to-[#1976d2] rounded-md"
                style={{ height: '70%' }}></div>
              <div
                className="w-4 bg-gradient-to-t from-[#4dd0e1] to-[#1976d2] rounded-md"
                style={{ height: '85%' }}></div>
            </div>
            <button
              className="dashboard-btn mt-4"
              onClick={() => alert('Download report')}>
              <FiDownload /> Download Report (PDF)
            </button>
          </DashboardCard>
          {/* Transparency Banner Section */}
          <div className="lg:col-span-3 md:col-span-2 col-span-1 p-8 md:p-10 rounded-2xl text-center text-white bg-blue-400 my-9">
            {/* Main Heading */}
            <h2 className="text-3xl font-bold mb-3">
              Transparency Builds Trust
            </h2>

            {/* Subtitle Paragraph */}
            <p className="max-w-3xl mx-auto opacity-95 mb-6">
              JalYukt enables every villager to see real-time updates of their
              water systems, ensuring accountability and fostering community
              awareness.
            </p>

            {/* "Know More" Button */}
            <button
              className="bg-white text-brand-blue-700 font-semibold px-8 py-3 rounded-lg shadow-md hover:bg-gray-100 transition-colors duration-300 text-blue-600"
              onClick={() => alert('Know More clicked!')}>
              Know More
            </button>
          </div>
        </main>
      </div>
    </>
  );
}

// Reusable Components for the Dashboard Page

const KpiCard = ({ icon, label, value }) => (
  <div className="flex-1 min-w-[180px] flex items-center justify-between bg-white p-4 rounded-xl shadow-soft">
    <div>
      <div className="text-sm text-brand-muted">{label}</div>
      <div className="text-2xl font-bold text-brand-blue-700">{value}</div>
    </div>
    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-brand-aqua to-brand-blue-500 text-white text-xl">
      {icon}
    </div>
  </div>
);

const DashboardCard = ({ title, subtitle, children, className = '' }) => (
  <section
    className={`bg-white p-5 rounded-card shadow-soft flex flex-col ${className}`}>
    <div className="flex justify-between items-center">
      <h2 className="font-bold text-slate-800">{title}</h2>
      {subtitle && (
        <p className="text-xs text-brand-muted font-semibold">{subtitle}</p>
      )}
    </div>
    {children}
  </section>
);

const StatPill = ({ label, value, highlight = false }) => (
  <div className="bg-blue-50/70 p-2.5 rounded-lg shadow-sm">
    {label}
    <br />
    <span
      className={`font-bold ${
        highlight ? 'text-brand-blue-500' : 'text-slate-800'
      }`}>
      {value}
    </span>
  </div>
);

const PumpStatus = ({ name, active }) => (
  <div
    className={`flex justify-between items-center p-2.5 rounded-lg text-sm ${
      active ? 'bg-green-50' : 'bg-red-50'
    }`}>
    <span className="font-semibold text-slate-700">{name}</span>
    <span
      className={`font-bold px-3 py-1 rounded-full text-xs ${
        active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}>
      {active ? 'Active' : 'Inactive'}
    </span>
  </div>
);

const alertStyles = {
  warning: 'bg-yellow-50 border-yellow-400',
  success: 'bg-green-50 border-green-400',
  info: 'bg-blue-50 border-blue-400',
};

const AlertItem = ({ type, text }) => (
  <div className={`p-2.5 rounded-lg border-l-4 ${alertStyles[type]}`}>
    {text}
  </div>
);
