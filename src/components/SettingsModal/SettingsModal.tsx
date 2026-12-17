import { Download, Eraser, RotateCcw, Trash, Upload } from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { useHabitos } from "../../contexts/habitosContexto";
import { useToast } from "../../contexts/toastContexto";
import { validarDados } from "../../services/armazenamento";
import { hojeISO } from "../../utils/datas";
import { ConfirmModal } from "../ConfirmModal/ConfirmModal";
import { Modal } from "../Modal/Modal";
import "./SettingsModal.css";

type Acao = "historico" | "exemplo" | "tudo";

const CONFIRMACOES: Record<Acao, { titulo: string; mensagem: string; botao: string; aviso: string }> = {
  historico: {
    titulo: "Apagar o histórico?",
    mensagem: "Os hábitos continuam, mas todas as marcações de todos os dias serão apagadas.",
    botao: "Apagar histórico",
    aviso: "Histórico apagado.",
  },
  exemplo: {
    titulo: "Voltar ao exemplo?",
    mensagem: "Seus hábitos e o histórico serão trocados pelos hábitos de exemplo do Habitus.",
    botao: "Voltar ao exemplo",
    aviso: "Hábitos de exemplo restaurados.",
  },
  tudo: {
    titulo: "Apagar tudo?",
    mensagem: "Todos os hábitos e todo o histórico serão apagados deste navegador.",
    botao: "Apagar tudo",
    aviso: "Tudo apagado. Crie o seu primeiro hábito.",
  },
};

export function SettingsModal({ aoFechar }: Readonly<{ aoFechar: () => void }>) {
  const { habitos, registros, importarDados, limparHistorico, restaurarExemplo, apagarTudo } = useHabitos();
  const { mostrarToast } = useToast();
  const [confirmando, setConfirmando] = useState<Acao | null>(null);
  const arquivoRef = useRef<HTMLInputElement>(null);

  function exportar() {
    const blob = new Blob([JSON.stringify({ versao: 1, habitos, registros }, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `habitus-${hojeISO()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    mostrarToast("Backup baixado.");
  }

  async function importar(evento: ChangeEvent<HTMLInputElement>) {
    const arquivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!arquivo) return;

    try {
      const dados = validarDados(JSON.parse(await arquivo.text()));
      importarDados(dados);
      mostrarToast(`Backup importado: ${dados.habitos.length} hábitos.`);
      aoFechar();
    } catch (erro) {
      mostrarToast(
        erro instanceof SyntaxError
          ? "Esse arquivo não é um backup do Habitus."
          : (erro as Error).message,
        "erro",
      );
    }
  }

  function confirmar(acao: Acao) {
    if (acao === "historico") limparHistorico();
    if (acao === "exemplo") restaurarExemplo();
    if (acao === "tudo") apagarTudo();
    mostrarToast(CONFIRMACOES[acao].aviso);
  }

  if (confirmando) {
    const textos = CONFIRMACOES[confirmando];
    return (
      <ConfirmModal
        titulo={textos.titulo}
        mensagem={textos.mensagem}
        textoConfirmar={textos.botao}
        aoConfirmar={() => confirmar(confirmando)}
        aoFechar={() => setConfirmando(null)}
      />
    );
  }

  return (
    <Modal titulo="Configurações" aoFechar={aoFechar}>
      <p className="config__texto">
        Os hábitos ficam salvos só neste navegador. Baixe um backup para não perder nada ou para levar para outro aparelho.
      </p>

      <h3 className="config__grupo">Backup</h3>
      <div className="config__lista">
        <button className="config__item" type="button" onClick={exportar}>
          <Download size={19} />
          <span>
            <strong>Baixar backup</strong>
            <small>Um arquivo .json com os hábitos e o histórico</small>
          </span>
        </button>
        <button className="config__item" type="button" onClick={() => arquivoRef.current?.click()}>
          <Upload size={19} />
          <span>
            <strong>Importar backup</strong>
            <small>Troca os dados atuais pelos do arquivo</small>
          </span>
        </button>
        <input ref={arquivoRef} type="file" accept="application/json,.json" hidden onChange={importar} />
      </div>

      <h3 className="config__grupo">Recomeçar</h3>
      <div className="config__lista">
        <button className="config__item" type="button" onClick={() => setConfirmando("historico")}>
          <Eraser size={19} />
          <span>
            <strong>Apagar o histórico</strong>
            <small>Mantém os hábitos e zera as marcações</small>
          </span>
        </button>
        <button className="config__item" type="button" onClick={() => setConfirmando("exemplo")}>
          <RotateCcw size={19} />
          <span>
            <strong>Voltar ao exemplo</strong>
            <small>Os dez hábitos e 16 semanas de exemplo</small>
          </span>
        </button>
        <button className="config__item config__item--perigo" type="button" onClick={() => setConfirmando("tudo")}>
          <Trash size={19} />
          <span>
            <strong>Apagar tudo</strong>
            <small>Começa do zero, sem nenhum hábito</small>
          </span>
        </button>
      </div>
    </Modal>
  );
}
