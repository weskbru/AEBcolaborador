import { useState, useMemo } from 'react';
import { useEmployee } from '../../context/EmployeeContext';
import type { Employee } from '@/types/employee';

export function useAdmin() {
  const { employees, addEmployee, updateEmployee, deleteEmployee, units } =
    useEmployee();

  /* =========================
     AUTH
  ========================== */
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  /* =========================
     UI
  ========================== */
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] =
    useState<string | null>(null);

  const [notification, setNotification] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  /* =========================
     FORM
  ========================== */
  const emptyForm: Employee = {
    id: '',
    nome: '',
    unidade: '',
    nomeUnidade: '',
    cargo: '',
    ramal: '',
    email: '',
    
  };

  const [formData, setFormData] = useState<Employee>(emptyForm);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  /* =========================
     AUTH ACTIONS
  ========================== */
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

  /* =========================
     FILTER
  ========================== */
  const filteredEmployees = useMemo<Employee[]>(() => {
  const term = searchTerm.toLowerCase().trim();
  if (!term) return employees;

  return employees.filter((emp: Employee) =>
    [emp.nome, emp.email, emp.unidade]
      .filter((value): value is string => typeof value === 'string')
      .some(value => value.toLowerCase().includes(term))
  );
}, [employees, searchTerm]);




  /* =========================
     CRUD ACTIONS
  ========================== */
  const handleAdd = () => {
    setFormData({
      ...emptyForm,
      id: crypto.randomUUID()
    });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setFormData(employee);
    setEditingId(employee.id);
    setIsModalOpen(true);
  };

  const validateForm = () => {
  const errors: Record<string, string> = {};

  if (!formData.nome.trim()) {
    errors.nome = 'Nome é obrigatório';
  }

  if (!formData.email?.trim()) {
    errors.email = 'Email é obrigatório';
  }

  if (!formData.unidade.trim()) {
    errors.Unidade = 'Unidade é obrigatória';
  }

  setFormErrors(errors);
  return Object.keys(errors).length === 0;
};


  const handleSubmit = () => {
    if (!validateForm()) return;

    if (editingId) {
      updateEmployee(editingId, formData);
      setNotification({ message: 'Colaborador atualizado!', type: 'success' });
    } else {
      addEmployee(formData);
      setNotification({ message: 'Colaborador adicionado!', type: 'success' });
    }

    setIsModalOpen(false);
    setFormData(emptyForm);
    setEditingId(null);
  };

  const confirmDelete = () => {
    if (!deleteConfirmationId) return;
    deleteEmployee(deleteConfirmationId);
    setDeleteConfirmationId(null);
  };

  /* =========================
     RETURN
  ========================== */
  return {
    // data
    employees,
    units,
    filteredEmployees,
    formData,
    formErrors,
    notification,

    // auth
    isAuthenticated,
    username,
    password,
    authError,

    // ui
    searchTerm,
    isModalOpen,
    isSubmitting,
    editingId,
    deleteConfirmationId,

    // setters
    setUsername,
    setPassword,
    setSearchTerm,
    setIsModalOpen,
    setDeleteConfirmationId,
    setFormData,

    // actions
    handleLogin,
    handleLogout,
    handleAdd,
    handleEdit,
    handleSubmit,
    confirmDelete
  };
}
