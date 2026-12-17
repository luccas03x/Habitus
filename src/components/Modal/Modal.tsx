import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import "./Modal.css";

type ModalProps = {
  titulo: string;
  aoFechar: () => void;
  children: ReactNode;
  tamanho?: "normal" | "pequeno";
};

/**
 * Base de todos os modais: fecha com Esc ou clicando fora,
 * trava a rolagem da página e devolve o foco ao fechar.
 */
export function Modal({ titulo, aoFechar, children, tamanho = "normal" }: Readonly<ModalProps>) {
  const conteudoRef = useRef<HTMLDivElement>(null);
  const aoFecharRef = useRef(aoFechar);

  useEffect(() => {
    aoFecharRef.current = aoFechar;
  }, [aoFechar]);

  useEffect(() => {
    const focoAnterior = document.activeElement as HTMLElement | null;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const primeiro = conteudoRef.current?.querySelector<HTMLElement>(
      "input:not([type=radio]):not([type=checkbox]), textarea, button:not(.modal__fechar)",
    );
    primeiro?.focus();

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") aoFecharRef.current();
    }
    document.addEventListener("keydown", aoTeclar);

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
      focoAnterior?.focus();
    };
  }, []);

  return (
    <div
      className="modal"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar();
      }}
    >
      <div
        ref={conteudoRef}
        className={`modal__conteudo modal__conteudo--${tamanho}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
      >
        <div className="modal__topo">
          <h2 id="modal-titulo">{titulo}</h2>
          <button className="modal__fechar botao-icone" type="button" aria-label="Fechar" onClick={aoFechar}>
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
