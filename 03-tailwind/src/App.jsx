import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchArea from './components/SearchArea';
import Products from './components/Products';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Atualiza a classe "dark" no <html>
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div className="flex flex-col gap-16 font-inter px-10 py-8 bg-white dark:bg-slate-900 min-h-screen">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <SearchArea />
      <Products />
      <Footer />
    </div>
  );
}

export default App;
