import { CircleAlert, CircleCheck, PartyPopper, X } from "lucide-react";
import type { TipoToast } from "../../contexts/toastContexto";
import "./Toast.css";

export type ToastItem = {
  id: number;
  mensagem: string;
  tipo: TipoToast;
};

const ICONES = { sucesso: CircleCheck, erro: CircleAlert, festa: PartyPopper };

export function Toast({ toasts, aoFechar }: Readonly<{ toasts: ToastItem[]; aoFechar: (id: number) => void }>) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((toast) => {
        const Icone = ICONES[toast.tipo];
        return (
          <div key={toast.id} className={`toast toast--${toast.tipo}`} role={toast.tipo === "erro" ? "alert" : "status"}>
            <Icone size={18} />
            <span>{toast.mensagem}</span>
            <button type="button" aria-label="Fechar aviso" onClick={() => aoFechar(toast.id)}>
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
