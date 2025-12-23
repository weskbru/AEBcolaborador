import React, { useState, useMemo } from 'react';
import { useEmployee } from '../context/EmployeeContext';
import { IEmployee } from '../types';
import { 
  Trash2, Edit2, Plus, LogIn, X, Save, Shield, User, 
  AlertCircle, AlertTriangle, CheckCircle, Camera, Lock, 
  Search, LogOut, Loader2
} from 'lucide-react';

const Admin: React.FC = () => {
  const { employees, addEmployee, updateEmployee, deleteEmployee, units } = useEmployee();
  
  // --- Auth State ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // --- UI/UX State ---
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<string | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // --- Form State ---
  const emptyForm: IEmployee = {
    id: '',
    nome: '',
    ramal: null,
    email: '',
    Unidade: '',
    nome_unidade: '',
    cargo: '',
    fotoUrl: ''
  };
  const [formData, setFormData] = useState<IEmployee>(emptyForm);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // --- Helpers ---
  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Credenciais inválidas.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  // --- Filtering Logic ---
  const filteredEmployees = useMemo(() => {
    if (!searchTerm) return employees;
    const lowerTerm = searchTerm.toLowerCase();
    return employees.filter(emp => 
      emp.nome.toLowerCase().includes(lowerTerm) ||
      emp.email.toLowerCase().includes(lowerTerm) ||
      emp.Unidade.toLowerCase().includes(lowerTerm)
    );
  }, [employees, searchTerm]);

  // --- CRUD Handlers ---
  const handleEdit = (employee: IEmployee) => {
    setFormData(employee);
    setFormErrors({});
    setEditingId(employee.id);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setFormData({ ...emptyForm, id: `emp-${Date.now()}` }); 
    setFormErrors({});
    setEditingId(null);
    setIsModalOpen(true);
  };

  const confirmDelete = () => {
    if (deleteConfirmationId) {
      deleteEmployee(deleteConfirmationId);
      showNotification('Colaborador removido com sucesso.');
      setDeleteConfirmationId(null);
    }
  };

  // --- Form Logic ---
  const validateField = (name: string, value: string | number | null): string => {
    let errorMsg = '';
    switch (name) {
      case 'nome':
        if (!value || value.toString().trim().length < 3) errorMsg = 'Mínimo 3 caracteres.';
        break;
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value || !emailRegex.test(value.toString())) errorMsg = 'Email inválido.';
        break;
      case 'ramal':
        if (value && (isNaN(Number(value)) || Number(value) < 100)) errorMsg = 'Mínimo 3 dígitos.';
        break;
      default: break;
    }
    return errorMsg;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let finalValue: string | number | null = value;

    // Email Masking Logic
    if (name === 'email_prefix') {
        const sanitizedPrefix = value.replace(/[^a-zA-Z0-9._-]/g, '').toLowerCase();
        const fullEmail = `${sanitizedPrefix}@aeb.gov.br`;
        setFormData(prev => ({ ...prev, email: fullEmail }));
        setFormErrors(prev => ({ ...prev, email: validateField('email', fullEmail) }));
        return;
    }

    // Ramal Logic
    if (name === 'ramal') {
      finalValue = value === '' ? null : parseInt(value);
    }

    setFormData(prev => ({ ...prev, [name]: finalValue }));
    setFormErrors(prev => ({ ...prev, [name]: validateField(name, finalValue) }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, fotoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const errors = {
      nome: validateField('nome', formData.nome),
      email: validateField('email', formData.email),
      ramal: validateField('ramal', formData.ramal)
    };
    
    const activeErrors = Object.fromEntries(Object.entries(errors).filter(([_, v]) => v !== ''));
    if (Object.keys(activeErrors).length > 0) {
      setFormErrors(activeErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate network delay for UX
    await new Promise(resolve => setTimeout(resolve, 600));

    if (editingId) {
      updateEmployee(editingId, formData);
      showNotification('Colaborador atualizado com sucesso.');
    } else {
      addEmployee(formData);
      showNotification('Colaborador Adicionado com Sucesso');
    }
    
    setIsSubmitting(false);
    setIsModalOpen(false);
  };

  const emailPrefix = formData.email ? formData.email.split('@')[0] : '';
  
  // Style Helpers
  const getInputClass = (fieldName: string) => {
    const baseClass = "block w-full rounded-xl border-gray-200 bg-white shadow-sm focus:border-blue-500 focus:ring-blue-500/20 transition-all py-2.5 px-4 text-gray-900 placeholder-gray-400 sm:text-sm";
    return formErrors[fieldName] 
      ? `${baseClass} border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50/30` 
      : `${baseClass} hover:border-blue-300`;
  };

  // --- RENDER: Login ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400"></div>
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-blue-50 rounded-2xl rotate-3 flex items-center justify-center shadow-sm border border-blue-100 mb-6 group transition-transform hover:rotate-6">
                <Shield className="h-8 w-8 text-blue-700" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Portal Administrativo</h2>
            <p className="mt-2 text-sm text-gray-500">Gerenciamento de recursos humanos</p>
          </div>

          <form className="mt-8 space-y-5" onSubmit={handleLogin}>
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute top-3.5 left-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="Usuário"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="relative">
                <Lock className="absolute top-3.5 left-3 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl bg-white text-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  placeholder="Senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {authError && (
                <div className="rounded-lg bg-red-50 p-3 flex items-center justify-center gap-2 border border-red-100">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <p className="text-red-600 text-sm font-medium">{authError}</p>
                </div>
            )}

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg shadow-blue-700/30 transition-all transform hover:-translate-y-0.5"
            >
              <LogIn className="h-5 w-5 mr-2" /> Acessar Sistema
            </button>
          </form>
          <div className="pt-2 text-center text-xs text-gray-400">
             Agência Espacial Brasileira &copy; {new Date().getFullYear()}
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER: Dashboard ---
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-5 z-50 animate-fade-in-up">
           <div className={`rounded-xl p-4 shadow-xl border flex items-center gap-3 ${notification.type === 'success' ? 'bg-white border-green-200 text-green-700' : 'bg-white border-red-200 text-red-700'}`}>
              {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              <p className="text-sm font-bold">{notification.message}</p>
           </div>
        </div>
      )}

      {/* Header */}
      <div className="sm:flex sm:items-center justify-between border-b border-gray-200 pb-8 gap-4">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Gerenciar Colaboradores</h1>
          <p className="mt-2 text-base text-gray-500">Base total: {employees.length} registros</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex flex-col sm:flex-row gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Buscar..." 
                    className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 w-full sm:w-64 transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button
                onClick={handleAdd}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all hover:-translate-y-0.5 gap-2"
            >
                <Plus className="w-5 h-5" /> Adicionar
            </button>
            <button
                onClick={handleLogout}
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50 hover:text-red-600 transition-all"
                title="Sair"
            >
                <LogOut className="w-5 h-5" />
            </button>
        </div>
      </div>
      
      {/* Table Section */}
      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow-sm ring-1 ring-black ring-opacity-5 md:rounded-2xl bg-white min-h-[400px]">
              
              {filteredEmployees.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                      <User className="w-16 h-16 text-gray-300 mb-4" />
                      <p className="text-lg font-medium">Nenhum colaborador encontrado</p>
                      <p className="text-sm">Tente ajustar sua busca ou adicione um novo registro.</p>
                  </div>
              ) : (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="py-5 pl-6 pr-3 text-left text-sm font-extrabold text-gray-500 uppercase tracking-wider sm:pl-8">Nome</th>
                        <th className="px-3 py-5 text-left text-sm font-extrabold text-gray-500 uppercase tracking-wider">Cargo</th>
                        <th className="px-3 py-5 text-left text-sm font-extrabold text-gray-500 uppercase tracking-wider">Unidade</th>
                        <th className="px-3 py-5 text-left text-sm font-extrabold text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="relative py-5 pl-3 pr-6 sm:pr-8"><span className="sr-only">Ações</span></th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                    {filteredEmployees.map((person) => (
                        <tr key={person.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="whitespace-nowrap py-4 pl-6 pr-3 sm:pl-8 align-middle">
                            <div className="flex items-center">
                            <div className="h-12 w-12 flex-shrink-0">
                                <img 
                                className="h-12 w-12 rounded-full object-cover shadow-sm ring-2 ring-white" 
                                src={person.fotoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(person.nome)}&background=0D8ABC&color=fff`} 
                                alt="" 
                                />
                            </div>
                            <div className="ml-4">
                                <div className="text-base font-bold text-gray-900">{person.nome}</div>
                            </div>
                            </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 font-medium">{person.cargo}</td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-800 border border-blue-100">
                            {person.Unidade}
                            </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">{person.email}</td>
                        <td className="whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium sm:pr-8">
                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => handleEdit(person)} className="text-gray-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                                <Edit2 className="w-5 h-5" />
                                </button>
                                <button onClick={() => setDeleteConfirmationId(person.id)} className="text-gray-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {deleteConfirmationId && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={() => setDeleteConfirmationId(null)}></div>
            <div className="relative bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-scale-in">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-bold text-center text-gray-900 mb-2">Excluir Colaborador</h3>
                <p className="text-sm text-center text-gray-500 mb-6">Tem certeza? Esta ação é irreversível.</p>
                <div className="flex flex-col sm:flex-row gap-3">
                    <button onClick={() => setDeleteConfirmationId(null)} className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50">Cancelar</button>
                    <button onClick={confirmDelete} className="w-full py-2.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 shadow-lg shadow-red-600/20">Sim, Excluir</button>
                </div>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed z-50 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
            <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsModalOpen(false)}></div>
            
            <div className="relative bg-white rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden animate-scale-in">
              <form onSubmit={handleSubmit}>
                <div className="bg-gray-50/80 border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-10 backdrop-blur-md">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">{editingId ? 'Editar Colaborador' : 'Novo Colaborador'}</h3>
                    </div>
                    <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 hover:bg-gray-200 p-2 rounded-full transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                </div>
                  
                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[75vh] overflow-y-auto">
                    {/* Photo */}
                    <div className="col-span-1 md:col-span-2 flex flex-col items-center mb-2">
                        <div className="relative group cursor-pointer">
                          <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-md ring-1 ring-gray-200 bg-gray-50">
                            {formData.fotoUrl ? (
                              <img src={formData.fotoUrl} alt="Preview" className="h-full w-full object-cover" />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-gray-300"><User className="h-10 w-10" /></div>
                            )}
                          </div>
                          <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-1.5 rounded-full shadow-md cursor-pointer hover:bg-blue-700 border-2 border-white">
                            <Camera className="w-4 h-4" />
                            <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                          </label>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Clique para alterar a foto</p>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                        <label className="block text-sm font-bold text-gray-700 mb-1">Nome Completo</label>
                        <input type="text" name="nome" required className={getInputClass('nome')} value={formData.nome} onChange={handleChange} placeholder="Ex: João da Silva" />
                        {formErrors.nome && <p className="text-xs text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{formErrors.nome}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Email Institucional</label>
                      <div className={`flex rounded-xl border ${formErrors.email ? 'border-red-300 bg-red-50/30' : 'border-gray-200 bg-white'} focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 overflow-hidden shadow-sm`}>
                        <input type="text" name="email_prefix" className="block flex-1 border-0 bg-transparent py-2.5 pl-4 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm text-right" placeholder="usuario" value={emailPrefix} onChange={handleChange} />
                        <span className="flex items-center bg-gray-50 px-3 text-gray-500 text-sm font-medium border-l border-gray-100">@aeb.gov.br</span>
                      </div>
                      {formErrors.email && <p className="text-xs text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{formErrors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Ramal</label>
                        <input type="number" name="ramal" className={getInputClass('ramal')} value={formData.ramal || ''} onChange={handleChange} placeholder="4000" />
                        {formErrors.ramal && <p className="text-xs text-red-500 mt-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1"/>{formErrors.ramal}</p>}
                    </div>

                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-sm font-bold text-gray-700 mb-1">Cargo / Função</label>
                      <input type="text" name="cargo" className={getInputClass('cargo')} value={formData.cargo} onChange={handleChange} placeholder="Ex: Analista em C&T" />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Unidade (Sigla)</label>
                        <select name="Unidade" className={getInputClass('Unidade')} value={formData.Unidade} onChange={handleChange}>
                            <option value="">Selecione...</option>
                            {units.map(u => <option key={u} value={u}>{u}</option>)}
                        </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Nome Unidade (Extenso)</label>
                      <input type="text" name="nome_unidade" className={getInputClass('nome_unidade')} value={formData.nome_unidade} onChange={handleChange} placeholder="Ex: Gabinete" />
                    </div>
                </div>

                <div className="bg-gray-50 px-6 py-4 flex flex-row-reverse gap-3 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex justify-center items-center rounded-xl bg-blue-700 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-800 disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                    {isSubmitting ? 'Salvando...' : 'Salvar Dados'}
                  </button>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setIsModalOpen(false)}
                    className="inline-flex justify-center items-center rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;