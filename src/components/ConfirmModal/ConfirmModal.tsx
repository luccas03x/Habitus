import { Modal } from "../Modal/Modal";

type ConfirmModalProps = {
  titulo: string;
  mensagem: string;
  textoConfirmar: string;
  aoConfirmar: () => void;
  aoFechar: () => void;
};

export function ConfirmModal({ titulo, mensagem, textoConfirmar, aoConfirmar, aoFechar }: Readonly<ConfirmModalProps>) {
  return (
    <Modal titulo={titulo} aoFechar={aoFechar} tamanho="pequeno">
      <p style={{ color: "var(--color-text-soft)" }}>{mensagem}</p>
      <div className="modal__acoes">
        <button className="botao botao--secundario" type="button" onClick={aoFechar}>
          Cancelar
        </button>
        <button
          className="botao botao--perigo"
          type="button"
          onClick={() => {
            aoConfirmar();
            aoFechar();
          }}
        >
          {textoConfirmar}
        </button>
      </div>
    </Modal>
  );
}
