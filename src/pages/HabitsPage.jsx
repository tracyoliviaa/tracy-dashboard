import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../context/AppContext';  // Add this import

const PRIORITY_COLORS = {
  hoch: 'text-rose-400 bg-rose-400/10',
  mittel: 'text-amber-400 bg-amber-400/10',
  niedrig: 'text-emerald-400 bg-emerald-400/10',
};

export const HabitsPage = () => {
  const { habits, toggleHabit } = useApp();  // Use global state
  const [filter, setFilter] = useState('Alle');  // Keep local filter

  const categories = ['Alle', ...new Set(habits.map(h => h.category))];

  const filtered = filter === 'Alle' ? habits : habits.filter(h => h.category === filter);
  const done = habits.filter(h => h.done).length;
  const rate = Math.round((done / habits.length) * 100);

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <p className="text-xs text-gray-500 mb-1">Gesamt</p>
          <p className="text-3xl font-bold">{habits.length}</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <p className="text-xs text-gray-500 mb-1">Erledigt</p>
          <p className="text-3xl font-bold text-violet-400">{done}</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <p className="text-xs text-gray-500 mb-1">Completion</p>
          <p className="text-3xl font-bold text-emerald-400">{rate}%</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
              filter === cat
                ? 'bg-violet-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits Liste */}
      <div className="flex flex-col gap-2">
        {filtered.map(habit => (
          <div
            key={habit.id}
            onClick={() => toggleHabit(habit.id)}  // Use global toggleHabit
            className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
              habit.done
                ? 'bg-gray-900/50 border-gray-800 opacity-60'
                : 'bg-gray-900 border-gray-800 hover:border-violet-500/50'
            }`}
          >
            {habit.done
              ? <CheckCircle2 className="w-5 h-5 text-violet-500 shrink-0" />
              : <Circle className="w-5 h-5 text-gray-600 shrink-0" />
            }
            <span className={`flex-1 text-sm font-medium ${habit.done ? 'line-through text-gray-500' : 'text-gray-100'}`}>
              {habit.name}
            </span>
            <span className="text-xs text-gray-500">{habit.category}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_COLORS[habit.priority]}`}>
              {habit.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};