import { Plus } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { AnelDoDia } from "../components/AnelDoDia/AnelDoDia";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { HabitoDoDia } from "../components/HabitoDoDia/HabitoDoDia";
import { IconeHabito } from "../components/IconeHabito/IconeHabito";
import { useAcoes } from "../components/Layout/acoes";
import { SemanaDias } from "../components/SemanaDias/SemanaDias";
import { useHabitos } from "../contexts/habitosContexto";
import { dataPorExtenso, ehDataValida, hojeISO, nomeDoDia } from "../utils/datas";
import {
  PERIODOS,
  diasCompletosSeguidos,
  habitosDoDia,
  progressoDoDia,
  sequenciaAtual,
  textoDaFrequencia,
  valorNoDia,
} from "../utils/habitos";
import "./Hoje.css";

export function Hoje() {
  const { habitos, registros, definirValor } = useHabitos();
  const { abrirNovoHabito } = useAcoes();
  const [parametros, setParametros] = useSearchParams();
  const hoje = hojeISO();

  const pedido = parametros.get("dia");
  const data = ehDataValida(pedido) && pedido <= hoje ? pedido : hoje;
  const ehHoje = data === hoje;

  const doDia = habitosDoDia(habitos, data);
  const foraDoDia = habitos.filter((h) => !h.pausado && h.criadoEm <= data && !doDia.includes(h));
  const progresso = progressoDoDia(habitos, registros, data);
  const completos = diasCompletosSeguidos(habitos, registros, hoje);

  function escolherDia(nova: string) {
    setParametros(nova === hoje ? {} : { dia: nova }, { replace: true });
  }

  const ativos = habitos.filter((h) => !h.pausado);

  return (
    <div className="pagina">
      <div className="pagina__topo">
        <div>
          <h1 className="pagina__titulo">{nomeDoDia(data, hoje)}</h1>
          <p className="pagina__subtitulo">{dataPorExtenso(data)}</p>
        </div>
        {!ehHoje && (
          <button className="botao botao--secundario" type="button" onClick={() => escolherDia(hoje)}>
            Voltar para hoje
          </button>
        )}
      </div>

      <SemanaDias selecionado={data} aoSelecionar={escolherDia} />

      {ativos.length === 0 ? (
        <EmptyState
          titulo="Nenhum hábito por aqui"
          texto="Crie o primeiro hábito que você quer acompanhar. Ele vai aparecer aqui todos os dias em que valer."
        >
          <button className="botao botao--primario" type="button" onClick={abrirNovoHabito}>
            <Plus size={18} />
            Criar hábito
          </button>
        </EmptyState>
      ) : (
        <div className="hoje">
          <section className="hoje__resumo cartao" aria-label="Resumo do dia">
            <AnelDoDia habitos={doDia} registros={registros} data={data} tamanho={208} espessura={18} grande>
              <strong className="hoje__numero">
                {progresso.feitos}
                <span>/{progresso.total}</span>
              </strong>
              <span className="hoje__legenda">{progresso.total === 1 ? "hábito feito" : "hábitos feitos"}</span>
            </AnelDoDia>

            <p className="hoje__frase">
              {progresso.total === 0
                ? "Nenhum hábito marcado para este dia."
                : progresso.feitos === progresso.total
                  ? "Tudo feito. Bom trabalho!"
                  : `Faltam ${progresso.total - progresso.feitos} para completar o dia.`}
            </p>

            <dl className="hoje__numeros">
              <div>
                <dt>Dias completos seguidos</dt>
                <dd>{completos}</dd>
              </div>
              <div>
                <dt>Andamento do dia</dt>
                <dd>{Math.round(progresso.fracao * 100)}%</dd>
              </div>
            </dl>
          </section>

          <div className="hoje__lista">
            {doDia.length === 0 && (
              <p className="hoje__aviso cartao">Nenhum hábito vale para este dia da semana.</p>
            )}

            {PERIODOS.map((periodo) => {
              const doPeriodo = doDia.filter((h) => h.periodo === periodo.id);
              if (doPeriodo.length === 0) return null;
              const feitos = doPeriodo.filter((h) => valorNoDia(registros, data, h.id) >= h.meta).length;

              return (
                <section key={periodo.id} className="hoje__periodo">
                  <div className="hoje__periodo-topo">
                    <h2 className="secao__titulo">{periodo.nome}</h2>
                    <span>
                      {feitos} de {doPeriodo.length}
                    </span>
                  </div>
                  <ul className="cartao hoje__habitos">
                    {doPeriodo.map((habito) => (
                      <HabitoDoDia
                        key={habito.id}
                        habito={habito}
                        valor={valorNoDia(registros, data, habito.id)}
                        sequencia={sequenciaAtual(habito, registros, hoje)}
                        bloqueado={false}
                        aoDefinir={(valor) => definirValor(data, habito.id, valor)}
                      />
                    ))}
                  </ul>
                </section>
              );
            })}

            {foraDoDia.length > 0 && (
              <details className="hoje__fora">
                <summary>
                  Fora deste dia ({foraDoDia.length})
                </summary>
                <ul>
                  {foraDoDia.map((habito) => (
                    <li key={habito.id}>
                      <IconeHabito habito={habito} tamanho="pequeno" />
                      <span>{habito.nome}</span>
                      <small>{textoDaFrequencia(habito.dias)}</small>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
