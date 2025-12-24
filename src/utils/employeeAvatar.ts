import { Employee } from '@/types/employee';


export function getEmployeeAvatar(employee: Employee) {
  return (
    employee.fotoUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      employee.nome
    )}&background=030A8C&color=F2E205&size=200&bold=true`
  );
}
