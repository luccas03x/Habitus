import { Pause, Pencil, Play, Plus, Trash } from "lucide-react";
import { useState } from "react";
import { ConfirmModal } from "../components/ConfirmModal/ConfirmModal";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { IconeHabito } from "../components/IconeHabito/IconeHabito";
import { useAcoes } from "../components/Layout/acoes";
import { useHabitos } from "../contexts/habitosContexto";
import { useToast } from "../contexts/toastContexto";
import type { Habito } from "../types/habito";
import { PERIODOS, textoDaFrequencia } from "../utils/habitos";
import "./Habitos.css";

function textoMeta(habito: Habito) {
  if (habito.meta === 1) return "Uma vez";
  return `${habito.meta} ${habito.unidade || "vezes"}`;
}

export function Habitos() {
  const { habitos, alternarPausa, excluirHabito } = useHabitos();
  const { abrirNovoHabito, abrirEdicao } = useAcoes();
  const { mostrarToast } = useToast();
  const [excluindo, setExcluindo] = useState<Habito | null>(null);

  const ativos = habitos.filter((h) => !h.pausado);
  const pausados = habitos.filter((h) => h.pausado);

  function lista(itens: Habito[]) {
    return (
      <ul className="cartao habitos">
        {itens.map((habito) => (
          <li key={habito.id} className={`habito ${habito.pausado ? "habito--pausado" : ""}`}>
            <IconeHabito habito={habito} />
            <div className="habito__texto">
              <h3>{habito.nome}</h3>
              {habito.descricao && <p>{habito.descricao}</p>}
              <ul className="habito__detalhes">
                <li>{textoDaFrequencia(habito.dias)}</li>
                <li>{textoMeta(habito)} por dia</li>
                <li>{PERIODOS.find((p) => p.id === habito.periodo)?.nome}</li>
              </ul>
            </div>
            <div className="habito__acoes">
              <button className="botao-icone" type="button" aria-label={`Editar ${habito.nome}`} title="Editar" onClick={() => abrirEdicao(habito)}>
                <Pencil size={18} />
              </button>
              <button
                className="botao-icone"
                type="button"
                aria-label={habito.pausado ? `Retomar ${habito.nome}` : `Pausar ${habito.nome}`}
                title={habito.pausado ? "Retomar" : "Pausar"}
                onClick={() => {
                  alternarPausa(habito.id);
                  mostrarToast(habito.pausado ? `"${habito.nome}" voltou para os seus dias.` : `"${habito.nome}" pausado.`);
                }}
              >
                {habito.pausado ? <Play size={18} /> : <Pause size={18} />}
              </button>
              <button
                className="botao-icone botao-icone--perigo"
                type="button"
                aria-label={`Excluir ${habito.nome}`}
                title="Excluir"
                onClick={() => setExcluindo(habito)}
              >
                <Trash size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="pagina">
      <div className="pagina__topo">
        <div>
          <h1 className="pagina__titulo">Hábitos</h1>
          <p className="pagina__subtitulo">Crie, ajuste ou pause os hábitos que você acompanha.</p>
        </div>
        {habitos.length > 0 && (
          <button className="botao botao--primario" type="button" onClick={abrirNovoHabito}>
            <Plus size={18} />
            Novo hábito
          </button>
        )}
      </div>

      {habitos.length === 0 ? (
        <EmptyState titulo="Nenhum hábito criado" texto="Comece por algo pequeno, como beber água ou arrumar a cama.">
          <button className="botao botao--primario" type="button" onClick={abrirNovoHabito}>
            <Plus size={18} />
            Criar hábito
          </button>
        </EmptyState>
      ) : (
        <>
          {ativos.length > 0 && (
            <section className="habitos__grupo">
              <h2 className="secao__titulo">Ativos <span>{ativos.length}</span></h2>
              {lista(ativos)}
            </section>
          )}
          {pausados.length > 0 && (
            <section className="habitos__grupo">
              <div>
                <h2 className="secao__titulo">Pausados <span>{pausados.length}</span></h2>
                <p className="secao__descricao">Não aparecem nos dias nem contam no progresso. O histórico fica guardado.</p>
              </div>
              {lista(pausados)}
            </section>
          )}
        </>
      )}

      {excluindo && (
        <ConfirmModal
          titulo="Excluir hábito?"
          mensagem={`"${excluindo.nome}" e todo o histórico dele serão apagados. Se quiser só dar um tempo, use Pausar.`}
          textoConfirmar="Excluir hábito"
          aoConfirmar={() => {
            excluirHabito(excluindo.id);
            mostrarToast(`"${excluindo.nome}" excluído.`);
          }}
          aoFechar={() => setExcluindo(null)}
        />
      )}
    </div>
  );
}
