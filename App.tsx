import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Admin from './pages/Admin';
import { EmployeeProvider } from './context/EmployeeContext';

const App: React.FC = () => {
  return (
    <EmployeeProvider>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
          <footer className="bg-white border-t border-gray-200 mt-auto py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
              <p>&copy; {new Date().getFullYear()} Agência Espacial Brasileira. Todos os direitos reservados.</p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </EmployeeProvider>
  );
};

export default App;