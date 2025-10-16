import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Ratgeber from './pages/Ratgeber';
import UeberUns from './pages/UeberUns';
import Kontakt from './pages/Kontakt';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Additional routes will be added later */}
            <Route path="/sanierung" element={<div className="py-20 text-center"><h1 className="text-4xl font-bold">Sanierungsbereiche</h1><p className="mt-4 text-gray-600">Seite in Entwicklung...</p></div>} />
            <Route path="/ratgeber" element={<Ratgeber />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/kontakt" element={<Kontakt />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

