export interface Employee {
  id: string;
  nome: string;
  email: string;
  cargo?: string;

  unidade: string;
  nomeUnidade?: string;

  ramal?: string;

  /**Futuro: foto vinda de API / CDN */
  fotoUrl?: string;
}
