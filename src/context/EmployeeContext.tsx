import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Employee } from "@/types/employee";
import type { EmployeeDTO } from "@/types/employee.dto";
import { INITIAL_DATA } from "@/data/data";

/* =========================
   TYPES
========================= */
interface EmployeeContextType {
  employees: Employee[];
  units: { id: string; nome: string }[];

  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, employee: Employee) => void;
  deleteEmployee: (id: string) => void;
}

/* =========================
   CONTEXT
========================= */
const EmployeeContext = createContext<EmployeeContextType | undefined>(
  undefined
);

/* =========================
   MAPPER (DTO → ENTITY)
========================= */
function mapDtoToEmployee(dto: EmployeeDTO): Employee {
  return {
    id: crypto.randomUUID(),
    nome: dto.nome,
    email: dto.email,
    cargo: dto.cargo,
    unidade: dto.Unidade,
    nomeUnidade: dto.nome_unidade,
    ramal: dto.ramal !== null && dto.ramal !== undefined
      ? String(dto.ramal)
      : undefined,
  };
}

/* =========================
   PROVIDER
========================= */
export function EmployeeProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(() => {
    try {
      const saved = localStorage.getItem("aeb_employees");

      if (saved) {
        return JSON.parse(saved) as Employee[];
      }

      // normaliza a base legada (DTO)
      return (INITIAL_DATA as EmployeeDTO[]).map(mapDtoToEmployee);
    } catch (error) {
      console.error("Erro ao carregar colaboradores", error);
      return [];
    }
  });

  /* =========================
     PERSISTÊNCIA
  ========================= */
  useEffect(() => {
    localStorage.setItem("aeb_employees", JSON.stringify(employees));
  }, [employees]);

  /* =========================
     CRUD
  ========================= */
  const addEmployee = (employee: Employee) => {
    setEmployees((prev) => [...prev, employee]);
  };

  const updateEmployee = (id: string, employee: Employee) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? employee : emp))
    );
  };

  const deleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  /* =========================
     UNIDADES
  ========================= */
  const units = useMemo(() => {
    const unique = Array.from(
      new Set(employees.map((e) => e.unidade).filter(Boolean))
    );

    return unique.map((nome) => ({
      id: nome,
      nome,
    }));
  }, [employees]);

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        units,
        addEmployee,
        updateEmployee,
        deleteEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

/* =========================
   HOOK
========================= */
export function useEmployee() {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error("useEmployee deve ser usado dentro de EmployeeProvider");
  }

  return context;
}
