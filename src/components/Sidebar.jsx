import { LayoutDashboard, CheckSquare, TrendingUp, Settings } from 'lucide-react';

const links = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#dashboard' },
  { icon: CheckSquare, label: 'Habits', href: '#habits' },
  { icon: TrendingUp, label: 'Finanzen', href: '#finanzen' },
  { icon: Settings, label: 'Einstellungen', href: '#settings' },
];

export const Sidebar = ({ active, setActive }) => (
  <aside className="w-64 min-h-screen bg-gray-900 border-r border-gray-800 flex flex-col p-4">
    <div className="mb-8 px-2">
      <h1 className="text-xl font-bold text-white">Tracy's Dashboard</h1>
      <p className="text-xs text-gray-500 mt-1">Personal HQ</p>
    </div>
    <nav className="flex flex-col gap-1">
      {links.map(({ icon: Icon, label, href }) => (
        <button
          key={label}
          onClick={() => setActive(label)}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
            active === label
              ? 'bg-violet-600 text-white'
              : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <Icon className="w-4 h-4" />
          {label}
        </button>
      ))}
    </nav>
  </aside>
);