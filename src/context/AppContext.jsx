import { createContext, useState, useContext } from 'react';
import { INITIAL_HABITS } from '../data/habits';  // Add this import

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);
  const [habits, setHabits] = useState(INITIAL_HABITS);  // Add habits state

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const toggleHabit = (id) => {  // Add toggleHabit function
    setHabits(habits.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const value = { 
    darkMode, 
    toggleDarkMode, 
    habits,      // Expose habits
    toggleHabit  // Expose toggleHabit
  };  // Updated value

  return (
    <AppContext.Provider value={value}>
      <div className={darkMode ? 'dark' : ''}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);