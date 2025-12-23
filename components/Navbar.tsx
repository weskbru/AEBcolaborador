import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex-shrink-0 flex items-center transition-opacity hover:opacity-80">
              <img 
                 src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Ag%C3%AAncia_Espacial_Brasileira_%28logo%29.svg" 
                 alt="Logo Agência Espacial Brasileira" 
                 className="h-14 w-auto object-contain" 
               />
            </Link>
            
            {/* Separador e Título do Sistema */}
            <div className="hidden md:flex flex-col justify-center border-l-2 border-gray-100 pl-6 h-12">
                <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Sistema Interno</span>
                <h1 className="text-lg font-bold text-gray-800 leading-tight">Catálogo de Colaboradores</h1>
            </div>
          </div>
          
          <div className="flex items-center">
            <Link
              to="/admin"
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center gap-2.5 ${
                isActive('/admin') 
                  ? 'bg-blue-50 text-blue-700 shadow-sm border border-blue-100 ring-2 ring-blue-100 ring-offset-1' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="hidden sm:inline">Administração</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;