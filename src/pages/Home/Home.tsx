import React, { useState, useMemo, useDeferredValue } from "react";
import { useEmployee } from "@/context/EmployeeContext";
import EmployeeCard from "@/components/EmployeeCard/EmployeeCard";
import { Search, Rocket, Users, Building2, Zap, Sparkles } from "lucide-react";
import type { Employee } from "@/types/employee";


const Home: React.FC = () => {
  const { employees, units } = useEmployee();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUnit, setSelectedUnit] = useState("");

  const deferredSearchTerm = useDeferredValue(searchTerm);
  const deferredSelectedUnit = useDeferredValue(selectedUnit);

  const filteredEmployees = useMemo(() => {
    const term = deferredSearchTerm.toLowerCase().trim();
    const unitFilter = deferredSelectedUnit;

    if (!term && !unitFilter) return employees;

    return employees.filter((employee: Employee) => {
      const nome = employee.nome?.toLowerCase() ?? "";
      const unidade = employee.unidade?.toLowerCase() ?? "";
      const cargo = employee.cargo?.toLowerCase() ?? "";

      // filtro por unidade
      if (unitFilter && employee.unidade !== unitFilter) {
        return false;
      }

      // se não há termo, só o filtro de unidade já resolve
      if (!term) return true;

      return (
        nome.includes(term) || unidade.includes(term) || cargo.includes(term)
      );
    });
  }, [employees, deferredSearchTerm, deferredSelectedUnit]);

  const displayLimit = 20;

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans text-slate-900">
      {/* --- HERO SECTION --- 
          Mudança: De Azul Chapado para Gradiente Slate/Indigo (Mais profissional) 
      */}
      <div className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 pt-20 pb-40 px-4 overflow-hidden">
        {/* Background Effects (Subtle Aurora) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
          <div className="absolute top-[10%] right-[20%] w-[400px] h-[400px] bg-cyan-400 rounded-full blur-[100px] mix-blend-screen opacity-50"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* Badge: Glassmorphism sutil */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-cyan-300 mb-8 backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase">
              Diretório Oficial
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Conectando o{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Universo AEB
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light mb-12 leading-relaxed">
            Localize colaboradores, ramais e unidades operacionais com agilidade
            e precisão.
          </p>

          {/* --- SEARCH COMPONENT --- 
              Mudança: Fundo Branco Limpo com sombras suaves. Botão Azul Royal.
          */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-2 rounded-3xl shadow-2xl shadow-blue-900/20 flex flex-col md:flex-row items-center gap-2 border border-slate-100">
              {/* Input de Texto */}
              <div className="flex-grow relative w-full group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-12 pr-4 py-4 bg-transparent border-none rounded-2xl focus:ring-0 text-slate-800 placeholder-slate-400 font-medium text-base"
                  placeholder="Pesquisar por nome, cargo ou ramal..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Divisor Vertical (Desktop) / Horizontal (Mobile) */}
              <div className="w-full md:w-px h-px md:h-12 bg-slate-100 mx-2"></div>

              {/* Select de Unidade */}
              <div className="w-full md:w-64 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Building2 className="h-5 w-5 text-slate-400" />
                </div>
                <select
                  className="block w-full pl-11 pr-10 py-4 bg-transparent border-none rounded-2xl focus:ring-0 text-slate-700 font-semibold appearance-none cursor-pointer hover:bg-slate-50 transition-colors text-sm"
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                >
                  <option value="">Todas as Unidades</option>
                  {units.map((unit) => (
                    <option key={unit.id} value={unit.nome}>
                      {unit.nome}
                    </option>
                  ))}
                </select>
              </div>

              {/* Botão de Ação */}
              <button className="w-full md:w-auto bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 active:scale-95">
                <Search className="w-5 h-5" />
                <span className="md:hidden">Buscar</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- RESULTS SECTION --- */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        {/* Header dos Resultados */}
        <div className="flex items-end justify-between mb-8 px-2">
          <div className="flex items-center gap-4 text-white">
            {/* Ícone flutuante sobre a borda do Hero */}
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-900/20 border border-blue-500/50 backdrop-blur-sm">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="mb-1">
              <p className="text-xs font-bold text-blue-200 uppercase tracking-wider">
                Base de Dados
              </p>
              <h3 className="text-xl font-bold text-white">
                {filteredEmployees.length > displayLimit
                  ? `Exibindo ${displayLimit} de ${filteredEmployees.length}`
                  : `${filteredEmployees.length} Registros`}
              </h3>
            </div>
          </div>
        </div>

        {filteredEmployees.length > 0 ? (
          <div className="flex flex-col gap-4">
            {/* Table Header Moderno (Card like) */}
            <div className="hidden xl:grid grid-cols-[100px_1.5fr_0.8fr_2fr_0.8fr_2fr_1.2fr] gap-6 px-8 py-4 bg-white/80 backdrop-blur-md text-slate-500 rounded-2xl text-xs font-bold uppercase tracking-wider shadow-sm border border-slate-200/60 sticky top-0 z-10">
              <div className="text-center">Foto</div>
              <div>Colaborador</div>
              <div className="text-center">Sigla</div>
              <div>Lotação</div>
              <div className="text-center">Ramal</div>
              <div>Email</div>
              <div className="text-center">Cargo</div>
            </div>

            <div className="space-y-4">
              {filteredEmployees
                .slice(0, displayLimit)
                .map((emp: Employee, idx: number) => (
                  <div
                    key={emp.id}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 transition-all duration-200 overflow-hidden"
                  >
                    <EmployeeCard employee={emp} index={idx} />
                  </div>
                ))}
            </div>

            {filteredEmployees.length > displayLimit && (
              <div className="text-center mt-12 mb-8">
                <div className="inline-block p-4 rounded-full bg-slate-100 text-slate-500 text-sm font-medium">
                  Mostrando os primeiros {displayLimit} resultados. Utilize a
                  busca para refinar.
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Empty State - Moderno e Clean */
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100 mt-4">
            <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Nenhum colaborador encontrado
            </h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-8">
              Não encontramos registros com os termos pesquisados. Tente usar
              apenas o primeiro nome ou a sigla da unidade.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedUnit("");
              }}
              className="px-8 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
