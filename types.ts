export interface IEmployee {
  id: string; // Generated unique identifier
  nome: string;
  ramal: number | null;
  email: string;
  Unidade: string;
  nome_unidade: string;
  cargo: string;
  fotoUrl?: string;
}

export interface IEmployeeContextType {
  employees: IEmployee[];
  addEmployee: (employee: IEmployee) => void;
  updateEmployee: (id: string, updatedEmployee: IEmployee) => void;
  deleteEmployee: (id: string) => void;
  units: string[];
}