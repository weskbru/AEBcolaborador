import React from "react";
import type { Employee } from "@/types/employee";

interface AdminModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  editingId: string | null;

  formData: Employee;
  formErrors: Record<string, string>;

  units: Array<{
    id: string;
    nome: string;
  }>;

  onClose: () => void;
  onSubmit: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => void;
}

export function AdminModal({
  isOpen,
  isSubmitting,
  editingId,
  formData,
  formErrors,
  units,
  onClose,
  onSubmit,
  onChange,
}: AdminModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Header */}
        <header className="modal-header">
          <h2>{editingId ? "Editar colaborador" : "Novo colaborador"}</h2>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </header>

        {/* Body */}
        <form
          className="modal-body"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          {/* Nome */}
          <div className="form-group">
            <label>Nome</label>
            <input name="nome" value={formData.nome} onChange={onChange} />
            {formErrors.nome && (
              <span className="error">{formErrors.nome}</span>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              value={formData.email ?? ""}
              onChange={onChange}
            />
            {formErrors.email && (
              <span className="error">{formErrors.email}</span>
            )}
          </div>

          {/* Unidade */}
          <div className="form-group">
            <label>Unidade</label>
            <select name="unidade" value={formData.unidade} onChange={onChange}>
              <option value="">Selecione</option>
              {units.map((unit) => (
                <option key={unit.id} value={unit.nome}>
                  {unit.nome}
                </option>
              ))}
            </select>
            {formErrors.Unidade && (
              <span className="error">{formErrors.Unidade}</span>
            )}
          </div>

          {/* Cargo */}
          <div className="form-group">
            <label>Cargo</label>
            <input name="cargo" value={formData.cargo} onChange={onChange} />
          </div>

          {/* Ramal */}
          <div className="form-group">
            <label>Ramal</label>
            <input
              name="ramal"
              value={formData.ramal ?? ""}
              onChange={onChange}
            />
          </div>

          {/* Footer */}
          <footer className="modal-footer">
            <button type="button" onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </button>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Salvando..."
                : editingId
                ? "Atualizar"
                : "Salvar"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
