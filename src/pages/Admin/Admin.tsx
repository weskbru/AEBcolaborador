import React from "react";
import { useAdmin } from "./userAdmin";

import { LogOut, Plus, Search, Edit2, Trash2, User } from "lucide-react";

const Admin: React.FC = () => {
  const {
    // auth
    isAuthenticated,
    username,
    password,
    authError,
    handleLogin,
    handleLogout,
    setUsername,
    setPassword,

    // data
    employees,
    filteredEmployees,
    units,

    // ui
    searchTerm,
    setSearchTerm,
    isModalOpen,
    setIsModalOpen,
    deleteConfirmationId,
    setDeleteConfirmationId,

    // actions
    handleAdd,
    handleEdit,
    confirmDelete,
  } = useAdmin();

  /* =========================
     LOGIN
  ========================== */
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <form
          onSubmit={handleLogin}
          className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
        >
          <h1 className="text-2xl font-bold text-center mb-6">
            Portal Administrativo
          </h1>

          <input
            type="text"
            placeholder="Usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 p-3 border rounded-xl"
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 p-3 border rounded-xl"
          />

          {authError && (
            <p className="text-red-500 text-sm mb-4">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold"
          >
            Entrar
          </button>
        </form>
      </div>
    );
  }

  /* =========================
     DASHBOARD
  ========================== */
  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Colaboradores</h1>
          <p className="text-gray-500">Total: {employees.length} registros</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl font-bold"
          >
            <Plus size={18} /> Adicionar
          </button>

          <button
            onClick={handleLogout}
            className="border px-4 py-2 rounded-xl"
            title="Sair"
          >
            <LogOut />
          </button>
        </div>
      </header>

      {/* Search */}
      <div className="mb-6 relative max-w-md">
        <Search className="absolute left-3 top-3 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar colaborador..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border rounded-xl"
        />
      </div>

      {/* Table */}
      {filteredEmployees.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <User size={48} className="mx-auto mb-4" />
          Nenhum colaborador encontrado
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left">Nome</th>
                <th className="p-4 text-left">Cargo</th>
                <th className="p-4 text-left">Unidade</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="border-t">
                  <td className="p-4 font-medium">{emp.nome}</td>
                  <td className="p-4">{emp.cargo}</td>
                  <td className="p-4">{emp.unidade}</td>
                  <td className="p-4 flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="p-2 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => setDeleteConfirmationId(emp.id)}
                      className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete confirm */}
      {deleteConfirmationId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <p className="mb-6 font-medium">
              Deseja realmente excluir este colaborador?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmationId(null)}
                className="px-4 py-2 border rounded-xl"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-xl"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal add/edit fica aqui depois */}
      {isModalOpen && <div>{/* AdminModal */}</div>}
    </div>
  );
};

export default Admin;
