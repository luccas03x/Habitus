import { useCallback, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Toast, type ToastItem } from "../components/Toast/Toast";
import { ToastContext, type TipoToast } from "./toastContexto";

const DURACAO = 3500;

export function ToastProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const proximoId = useRef(0);

  const fecharToast = useCallback((id: number) => {
    setToasts((atuais) => atuais.filter((toast) => toast.id !== id));
  }, []);

  const mostrarToast = useCallback(
    (mensagem: string, tipo: TipoToast = "sucesso") => {
      proximoId.current += 1;
      const id = proximoId.current;
      // No máximo 3 avisos na tela ao mesmo tempo
      setToasts((atuais) => [...atuais.slice(-2), { id, mensagem, tipo }]);
      window.setTimeout(() => fecharToast(id), DURACAO);
    },
    [fecharToast],
  );

  const valor = useMemo(() => ({ mostrarToast }), [mostrarToast]);

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <Toast toasts={toasts} aoFechar={fecharToast} />
    </ToastContext.Provider>
  );
}
