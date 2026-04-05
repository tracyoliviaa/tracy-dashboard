import { useApp } from '../context/AppContext';  // Add this import
import { CheckCircle2, TrendingUp, Flame, Star } from 'lucide-react';

const KPICard = ({ label, value, color, icon: Icon }) => (
  <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
    <div className="flex items-center justify-between mb-3">
      <p className="text-xs text-gray-500">{label}</p>
      <Icon className={`w-4 h-4 ${color}`} />
    </div>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

export const DashboardPage = ({ setActive }) => {
  const { habits } = useApp();  // Add this
  const today = new Date().toLocaleDateString('de-DE', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
  const done = habits.filter(h => h.done).length;  // Add this

  return (
    <div>
      {/* Begrüßung */}
      <div className="mb-8">
        <h3 className="text-gray-500 text-sm mb-1">{today}</h3>
        <p className="text-xl text-gray-300">Guten Morgen, Tracy 👋</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard 
          label="Habits heute" 
          value={`${done} / ${habits.length}`}  // Dynamic value
          color="text-violet-400" 
          icon={CheckCircle2} 
        />
        <KPICard label="Streak" value="3 Tage" color="text-amber-400" icon={Flame} />
        <KPICard label="Diese Woche" value="73%" color="text-emerald-400" icon={TrendingUp} />
        <KPICard label="Punkte" value="120" color="text-rose-400" icon={Star} />
      </div>

      {/* Quick Actions - unchanged */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h3 className="text-sm font-semibold text-gray-400 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setActive('Habits')}
            className="p-3 bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 rounded-lg text-sm text-violet-300 transition-all text-left"
          >
            ✅ Habits öffnen
          </button>
          <button 
            onClick={() => setActive('Finanzen')}
            className="p-3 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 rounded-lg text-sm text-emerald-300 transition-all text-left"
          >
            📈 Finanzen checken
          </button>
          <button className="p-3 bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/30 rounded-lg text-sm text-amber-300 transition-all text-left">
            🔥 Streak pflegen
          </button>
          <button className="p-3 bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 rounded-lg text-sm text-rose-300 transition-all text-left">
            ⚙️ Einstellungen
          </button>
        </div>
      </div>
    </div>
  );
};