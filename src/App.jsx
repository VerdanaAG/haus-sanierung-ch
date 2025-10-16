import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Ratgeber from './pages/Ratgeber';
import UeberUns from './pages/UeberUns';
import Kontakt from './pages/Kontakt';
import BlogArtikel from './pages/BlogArtikel';
import Sanierungsbereiche from './pages/Sanierungsbereiche';
import SanierungDetail from './pages/SanierungDetail';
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
            <Route path="/sanierung" element={<Sanierungsbereiche />} />
            <Route path="/sanierung/:slug" element={<SanierungDetail />} />
            <Route path="/ratgeber" element={<Ratgeber />} />
            <Route path="/ueber-uns" element={<UeberUns />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/ratgeber/:slug" element={<BlogArtikel />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

