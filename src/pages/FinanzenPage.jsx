import { useState } from 'react';
import { TrendingUp, PiggyBank, Target, Plus } from 'lucide-react';

const INITIAL_INVESTMENTS = [
  { id: 1, name: 'VWCE', anteile: 10, kaufpreis: 98.50, aktuell: 112.30 },
  { id: 2, name: 'Notgroschen', anteile: null, kaufpreis: null, aktuell: 3000 },
];

export const FinanzenPage = () => {
  const [investments, setInvestments] = useState(INITIAL_INVESTMENTS);
  const [sparrate, setSparrate] = useState(150);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', anteile: '', kaufpreis: '', aktuell: '' });

  const totalInvestiert = investments.reduce((sum, inv) =>
    sum + (inv.anteile ? inv.anteile * inv.kaufpreis : inv.kaufpreis || 0), 0);
  const totalAktuell = investments.reduce((sum, inv) =>
    sum + (inv.anteile ? inv.anteile * inv.aktuell : inv.aktuell), 0);
  const gewinn = totalAktuell - totalInvestiert;
  const gewinnProzent = Math.round((gewinn / totalInvestiert) * 100);

  const handleAdd = () => {
    if (!form.name || !form.aktuell) return;
    setInvestments([...investments, {
      id: Date.now(),
      name: form.name,
      anteile: form.anteile ? Number(form.anteile) : null,
      kaufpreis: form.kaufpreis ? Number(form.kaufpreis) : null,
      aktuell: Number(form.aktuell)
    }]);
    setForm({ name: '', anteile: '', kaufpreis: '', aktuell: '' });
    setShowAdd(false);
  };

  return (
    <div>
      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <PiggyBank className="w-4 h-4 text-violet-400" />
            <p className="text-xs text-gray-500">Investiert</p>
          </div>
          <p className="text-2xl font-bold text-violet-400">€{totalInvestiert.toFixed(2)}</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <p className="text-xs text-gray-500">Aktuell</p>
          </div>
          <p className="text-2xl font-bold text-emerald-400">€{totalAktuell.toFixed(2)}</p>
        </div>
        <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-amber-400" />
            <p className="text-xs text-gray-500">Gewinn/Verlust</p>
          </div>
          <p className={`text-2xl font-bold ${gewinn >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {gewinn >= 0 ? '+' : ''}€{gewinn.toFixed(2)} ({gewinnProzent}%)
          </p>
        </div>
      </div>

      {/* Sparrate */}
      <div className="bg-gray-900 rounded-xl p-5 border border-gray-800 mb-6">
        <p className="text-xs text-gray-500 mb-2">Monatliche Sparrate (VWCE via Trade Republic)</p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={sparrate}
            onChange={e => setSparrate(Number(e.target.value))}
            className="w-32 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-violet-500"
          />
          <span className="text-gray-400 text-sm">€ / Monat</span>
          <span className="text-gray-600 text-xs ml-auto">≈ €{(sparrate * 12).toLocaleString()} / Jahr</span>
        </div>
      </div>

      {/* Investments Tabelle */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden mb-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <h3 className="text-sm font-semibold text-gray-400">Positionen</h3>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 transition-colors"
          >
            <Plus className="w-3 h-3" /> Hinzufügen
          </button>
        </div>

        {showAdd && (
          <div className="px-5 py-4 border-b border-gray-800 grid grid-cols-4 gap-3">
            {['Name', 'Anteile', 'Kaufpreis', 'Aktuell'].map((ph, i) => (
              <input
                key={ph}
                placeholder={ph}
                value={Object.values(form)[i]}
                onChange={e => setForm({ ...form, [Object.keys(form)[i]]: e.target.value })}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-violet-500"
              />
            ))}
            <button onClick={handleAdd} className="col-span-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-xs text-white transition-colors">
              Speichern
            </button>
          </div>
        )}

        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-600 border-b border-gray-800">
              <th className="text-left px-5 py-3">Name</th>
              <th className="text-right px-5 py-3">Anteile</th>
              <th className="text-right px-5 py-3">Kaufpreis</th>
              <th className="text-right px-5 py-3">Aktuell</th>
              <th className="text-right px-5 py-3">Wert</th>
            </tr>
          </thead>
          <tbody>
            {investments.map(inv => (
              <tr key={inv.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                <td className="px-5 py-3 text-gray-200 font-medium">{inv.name}</td>
                <td className="px-5 py-3 text-right text-gray-400">{inv.anteile ?? '—'}</td>
                <td className="px-5 py-3 text-right text-gray-400">{inv.kaufpreis ? `€${inv.kaufpreis}` : '—'}</td>
                <td className="px-5 py-3 text-right text-gray-400">{`€${inv.aktuell}`}</td>
                <td className="px-5 py-3 text-right text-emerald-400 font-medium">
                  €{(inv.anteile ? inv.anteile * inv.aktuell : inv.aktuell).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};