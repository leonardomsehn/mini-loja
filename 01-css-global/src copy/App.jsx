import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Products from './components/Products';
import Footer from './components/Footer';
import "./styles.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Atualiza a classe "dark" no <html>
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <div>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Products />
      <Footer />
    </div>
  );
}

export default App;
