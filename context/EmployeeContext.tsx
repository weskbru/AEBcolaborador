import React, { createContext, useContext, useState, ReactNode, useMemo, useEffect } from 'react';
import { IEmployee, IEmployeeContextType } from '../types';
import { INITIAL_DATA } from '../data';

const EmployeeContext = createContext<IEmployeeContextType | undefined>(undefined);

export const EmployeeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<IEmployee[]>(() => {
    try {
      const saved = localStorage.getItem('aeb_employees');
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch (error) {
      console.error("Failed to load employees from localStorage", error);
      return INITIAL_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('aeb_employees', JSON.stringify(employees));
    } catch (error) {
      console.error("Failed to save employees to localStorage", error);
    }
  }, [employees]);

  const addEmployee = (employee: IEmployee) => {
    setEmployees(prev => [...prev, employee]);
  };

  const updateEmployee = (id: string, updatedEmployee: IEmployee) => {
    setEmployees(prev => prev.map(emp => emp.id === id ? updatedEmployee : emp));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const units = useMemo(() => {
    const uniqueUnits = Array.from(new Set(employees.map(e => e.Unidade).filter(Boolean)));
    return uniqueUnits.sort();
  }, [employees]);

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee, units }}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployee must be used within an EmployeeProvider');
  }
  return context;
};