import { HashRouter, Routes, Route } from "react-router-dom";

import Navbar from "@/components/Navbar/Navbar";
import Home from "@/pages/Home/Home";
import Admin from "@/pages/Admin/Admin";
import { EmployeeProvider } from "@/context/EmployeeContext";

function App() {
  return (
    <EmployeeProvider>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>

          <footer className="bg-white border-t border-gray-200 py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
              <p>
                &copy; {new Date().getFullYear()} Agência Espacial Brasileira.
                Todos os direitos reservados.
              </p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </EmployeeProvider>
  );
}

export default App;
