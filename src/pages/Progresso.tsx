import { Flame, Trophy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { IconeHabito } from "../components/IconeHabito/IconeHabito";
import { useHabitos } from "../contexts/habitosContexto";
import { MESES, dataCurta, deISO, hojeISO, inicioDaSemana, somarDias } from "../utils/datas";
import { melhorSequencia, progressoDoDia, sequenciaAtual, taxaDoHabito, textoDaFrequencia } from "../utils/habitos";
import "./Calendario.css";
import "./Progresso.css";

const SEMANAS = 20;

function nivel(fracao: number) {
  if (fracao <= 0) return 0;
  if (fracao < 0.4) return 1;
  if (fracao < 0.7) return 2;
  if (fracao < 1) return 3;
  return 4;
}

function porcento(valor: number | null) {
  return valor === null ? "–" : `${Math.round(valor * 100)}%`;
}

export function Progresso() {
  const { habitos, registros } = useHabitos();
  const navegar = useNavigate();
  const hoje = hojeISO();
  const ontem = somarDias(hoje, -1);
  const [barraAtiva, setBarraAtiva] = useState<string | null>(null);
  const mapaRef = useRef<HTMLDivElement>(null);

  // Em telas estreitas, o mapa começa mostrando as semanas mais recentes
  useEffect(() => {
    const mapa = mapaRef.current;
    if (mapa) mapa.scrollLeft = mapa.scrollWidth;
  }, []);

  // Média dos dias que já acabaram (hoje entra quando o dia termina)
  function media(dias: number) {
      let soma = 0;
      let contados = 0;
      let completos = 0;
      for (let i = 0; i < dias; i++) {
        const p = progressoDoDia(habitos, registros, somarDias(ontem, -i));
        if (p.total === 0) continue;
        soma += p.fracao;
        contados += 1;
        if (p.feitos === p.total) completos += 1;
      }
      return { taxa: contados ? soma / contados : null, completos, contados };
  }

  const ativos = habitos.filter((h) => !h.pausado);

  if (ativos.length === 0) {
    return (
      <div className="pagina">
        <h1 className="pagina__titulo">Progresso</h1>
        <EmptyState titulo="Ainda não há progresso para mostrar" texto="Crie um hábito e marque os dias em que você o cumpriu." />
      </div>
    );
  }

  const semana = media(7);
  const mes = media(30);

  const porHabito = ativos
    .map((habito) => ({
      habito,
      taxa: taxaDoHabito(habito, registros, 30, hoje),
      atual: sequenciaAtual(habito, registros, hoje),
      recorde: melhorSequencia(habito, registros, hoje),
    }))
    .sort((a, b) => (b.taxa ?? -1) - (a.taxa ?? -1));

  const destaque = [...porHabito].sort((a, b) => b.atual - a.atual)[0];

  // Mapa das últimas semanas: colunas = semanas, linhas = dias (segunda a domingo)
  const inicioMapa = somarDias(inicioDaSemana(hoje), -(SEMANAS - 1) * 7);
  const colunas = Array.from({ length: SEMANAS }, (_, s) =>
    Array.from({ length: 7 }, (_, d) => somarDias(inicioMapa, s * 7 + d)),
  );

  // Barras dos últimos 30 dias
  const ultimos30 = Array.from({ length: 30 }, (_, i) => somarDias(hoje, i - 29));
  const ativa = barraAtiva ? progressoDoDia(habitos, registros, barraAtiva) : null;

  return (
    <div className="pagina">
      <div>
        <h1 className="pagina__titulo">Progresso</h1>
        <p className="pagina__subtitulo">Como os seus hábitos estão indo. Hoje entra na conta quando o dia acabar.</p>
      </div>

      <dl className="cartao numeros">
        <div>
          <dt>Últimos 7 dias</dt>
          <dd>{porcento(semana.taxa)}</dd>
          <small>dos hábitos cumpridos</small>
        </div>
        <div>
          <dt>Últimos 30 dias</dt>
          <dd>{porcento(mes.taxa)}</dd>
          <small>dos hábitos cumpridos</small>
        </div>
        <div>
          <dt>Dias completos</dt>
          <dd>
            {mes.completos}
            <span> de {mes.contados}</span>
          </dd>
          <small>nos últimos 30 dias</small>
        </div>
        <div>
          <dt>Maior sequência agora</dt>
          <dd className="numeros__sequencia">
            <Flame size={22} aria-hidden="true" />
            {destaque.atual}
            <span> dias</span>
          </dd>
          <small>{destaque.atual > 0 ? destaque.habito.nome : "Nenhuma sequência ainda"}</small>
        </div>
      </dl>

      <section className="cartao bloco">
        <div>
          <h2 className="secao__titulo">Últimas {SEMANAS} semanas</h2>
          <p className="secao__descricao">Cada quadrado é um dia. Quanto mais forte a cor, mais hábitos cumpridos.</p>
        </div>

        <div className="mapa" ref={mapaRef}>
          <div className="mapa__dias" aria-hidden="true">
            <span>Seg</span>
            <span />
            <span>Qua</span>
            <span />
            <span>Sex</span>
            <span />
            <span>Dom</span>
          </div>
          <div className="mapa__grade">
            {colunas.map((coluna) => {
              const primeiroDoMes = coluna.find((d) => deISO(d).getDate() === 1 || d === inicioMapa);
              return (
                <div key={coluna[0]} className="mapa__coluna">
                  <span className="mapa__mes" aria-hidden="true">
                    {primeiroDoMes ? MESES[deISO(primeiroDoMes).getMonth()].slice(0, 3) : ""}
                  </span>
                  {coluna.map((data) => {
                    if (data > hoje) return <span key={data} className="mapa__dia mapa__dia--futuro" />;
                    const p = progressoDoDia(habitos, registros, data);
                    const dica = `${dataCurta(data)}: ${p.total ? `${p.feitos} de ${p.total} hábitos` : "sem hábitos"}`;
                    return (
                      <button
                        key={data}
                        type="button"
                        className={`mapa__dia ${p.total ? `calendario__dia--nivel-${nivel(p.fracao)}` : "mapa__dia--sem"} ${data === hoje ? "mapa__dia--hoje" : ""}`}
                        data-dica={dica}
                        aria-label={dica}
                        onClick={() => navegar(data === hoje ? "/" : `/?dia=${data}`)}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        <div className="calendario__legenda" aria-hidden="true">
          <span>Menos</span>
          {[0, 1, 2, 3, 4].map((n) => (
            <i key={n} className={`calendario__amostra calendario__dia--nivel-${n}`} />
          ))}
          <span>Mais</span>
        </div>
      </section>

      <section className="cartao bloco">
        <div className="bloco__topo">
          <div>
            <h2 className="secao__titulo">Últimos 30 dias</h2>
            <p className="secao__descricao">Quanto de cada dia foi cumprido.</p>
          </div>
          <p className="barras__leitura" aria-live="polite">
            {barraAtiva && ativa
              ? `${dataCurta(barraAtiva)}: ${ativa.total ? `${Math.round(ativa.fracao * 100)}%, ${ativa.feitos} de ${ativa.total} hábitos` : "sem hábitos"}`
              : ""}
          </p>
        </div>

        <div className="barras" onMouseLeave={() => setBarraAtiva(null)}>
          <div className="barras__eixo" aria-hidden="true">
            <span>100%</span>
            <span>50%</span>
            <span>0%</span>
          </div>
          <div className="barras__area">
            <div className="barras__grade" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <ol className="barras__lista">
              {ultimos30.map((data, i) => {
                const p = progressoDoDia(habitos, registros, data);
                return (
                  <li key={data}>
                    <button
                      type="button"
                      className={`barras__coluna ${barraAtiva === data ? "barras__coluna--ativa" : ""}`}
                      aria-label={`${dataCurta(data)}: ${Math.round(p.fracao * 100)}%`}
                      onMouseEnter={() => setBarraAtiva(data)}
                      onFocus={() => setBarraAtiva(data)}
                      onBlur={() => setBarraAtiva(null)}
                      onClick={() => navegar(data === hoje ? "/" : `/?dia=${data}`)}
                    >
                      <span
                        className={`barras__barra ${data === hoje ? "barras__barra--hoje" : ""}`}
                        style={{ height: `${Math.max(p.fracao * 100, p.total ? 1.5 : 0)}%` }}
                      />
                    </button>
                    {(i % 7 === 1 || data === hoje) && (
                      <span className="barras__data" aria-hidden="true">
                        {data === hoje ? "Hoje" : dataCurta(data)}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="cartao bloco">
        <div>
          <h2 className="secao__titulo">Por hábito</h2>
          <p className="secao__descricao">Aproveitamento nos últimos 30 dias, contando só os dias em que cada hábito vale.</p>
        </div>

        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Hábito</th>
              <th scope="col">Últimos 30 dias</th>
              <th scope="col">Sequência</th>
              <th scope="col">Recorde</th>
            </tr>
          </thead>
          <tbody>
            {porHabito.map(({ habito, taxa, atual, recorde }) => (
              <tr key={habito.id} className={`cor--${habito.cor}`}>
                <th scope="row">
                  <div className="tabela__habito">
                    <IconeHabito habito={habito} tamanho="pequeno" />
                    <span>
                      {habito.nome}
                      <small>{textoDaFrequencia(habito.dias)}</small>
                    </span>
                  </div>
                </th>
                <td>
                  <div className="tabela__taxa">
                    <span className="tabela__trilho">
                      <span style={{ width: `${(taxa ?? 0) * 100}%` }} />
                    </span>
                    <strong>{porcento(taxa)}</strong>
                  </div>
                </td>
                <td>
                  <span className={`tabela__sequencia ${atual >= 2 ? "tabela__sequencia--quente" : ""}`}>
                    <Flame size={15} aria-hidden="true" />
                    {atual} {atual === 1 ? "dia" : "dias"}
                  </span>
                </td>
                <td>
                  <span className="tabela__recorde">
                    <Trophy size={15} aria-hidden="true" />
                    {recorde} {recorde === 1 ? "dia" : "dias"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
