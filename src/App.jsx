import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { HabitsPage } from './pages/HabitsPage';
import { DashboardPage } from './pages/DashboardPage';  
import { FinanzenPage } from './pages/FinanzenPage';


const Inner = () => {
  const [active, setActive] = useState('Dashboard');

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <Sidebar active={active} setActive={setActive} />
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">{active}</h2>
        {active === 'Dashboard' && <DashboardPage />}
        {active === 'Habits' && <HabitsPage />}
        {active === 'Finanzen' && <FinanzenPage />}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <Inner />
    </AppProvider>
  );
}

export default App;