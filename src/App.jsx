import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CryptoProvider } from './context/CryptoContext';
import Home from './pages/Home';
function App() {
  return (
    <CryptoProvider>
      <Router>
        {/* Tailwind CSS Styling */}
        <nav className="p-5 bg-indigo-900 text-white flex justify-between shadow-lg">
          <h1 className="text-xl font-bold tracking-widest">CRYPTO-PULSE</h1>
          <div className="flex gap-6">
            <Link to="/" className="hover:text-cyan-400">Market</Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </CryptoProvider>
  );
}
export default App;
