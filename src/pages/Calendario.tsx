import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";
import { useHabitos } from "../contexts/habitosContexto";
import { DIAS_CURTOS, MESES, dataCurta, deISO, hojeISO, inicioDaSemana, paraISO, somarDias } from "../utils/datas";
import { feitoNoDia, progressoDoDia, textoDaMeta, valeNoDia, valorNoDia } from "../utils/habitos";
import "./Calendario.css";

/** Nível de 0 a 4 na escala de verdes do calendário. */
function nivel(fracao: number) {
  if (fracao <= 0) return 0;
  if (fracao < 0.4) return 1;
  if (fracao < 0.7) return 2;
  if (fracao < 1) return 3;
  return 4;
}

export function Calendario() {
  const { habitos, registros } = useHabitos();
  const navegar = useNavigate();
  const hoje = hojeISO();
  const [mes, setMes] = useState(() => hoje.slice(0, 7));
  const [filtro, setFiltro] = useState("todos");

  const habito = habitos.find((h) => h.id === filtro);
  const primeiro = `${mes}-01`;
  const ultimo = paraISO(new Date(deISO(primeiro).getFullYear(), deISO(primeiro).getMonth() + 1, 0));
  const inicioGrade = inicioDaSemana(primeiro);
  const semanas = Math.ceil((deISO(ultimo).getTime() - deISO(inicioGrade).getTime()) / (7 * 86_400_000) + 0.01);
  const dias = Array.from({ length: semanas * 7 }, (_, i) => somarDias(inicioGrade, i));

  function trocarMes(passo: number) {
    const data = deISO(primeiro);
    setMes(paraISO(new Date(data.getFullYear(), data.getMonth() + passo, 1)).slice(0, 7));
  }

  // Resumo do mês (só dias que já passaram)
  const diasDoMes = dias.filter((d) => d.startsWith(mes) && d <= hoje);
  let completos = 0;
  let soma = 0;
  let contados = 0;
  for (const data of diasDoMes) {
    if (habito) {
      if (!valeNoDia(habito, data)) continue;
      contados += 1;
      if (feitoNoDia(habito, registros, data)) completos += 1;
    } else {
      const p = progressoDoDia(habitos, registros, data);
      if (p.total === 0) continue;
      contados += 1;
      soma += p.fracao;
      if (p.feitos === p.total) completos += 1;
    }
  }
  const media = contados ? Math.round(((habito ? completos : soma) / contados) * 100) : 0;
  const nomeMes = MESES[deISO(primeiro).getMonth()];

  if (habitos.length === 0) {
    return (
      <div className="pagina">
        <h1 className="pagina__titulo">Calendário</h1>
        <EmptyState titulo="O calendário está vazio" texto="Crie um hábito para ver aqui como foi cada dia do mês." />
      </div>
    );
  }

  return (
    <div className="pagina">
      <div className="pagina__topo">
        <div>
          <h1 className="pagina__titulo">Calendário</h1>
          <p className="pagina__subtitulo">Como foi cada dia. Toque num dia para ver e marcar os hábitos dele.</p>
        </div>
        <label className="calendario__filtro">
          <span className="sr-only">Mostrar</span>
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            <option value="todos">Todos os hábitos</option>
            {habitos.map((h) => (
              <option key={h.id} value={h.id}>
                {h.nome}
              </option>
            ))}
          </select>
        </label>
      </div>

      <section className="cartao calendario">
        <div className="calendario__topo">
          <div className="calendario__mes">
            <button className="botao-icone" type="button" aria-label="Mês anterior" onClick={() => trocarMes(-1)}>
              <ChevronLeft size={20} />
            </button>
            <h2>
              {nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1)} de {mes.slice(0, 4)}
            </h2>
            <button
              className="botao-icone"
              type="button"
              aria-label="Próximo mês"
              disabled={mes >= hoje.slice(0, 7)}
              onClick={() => trocarMes(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <dl className="calendario__resumo">
            <div>
              <dt>{habito ? "Dias cumpridos" : "Dias completos"}</dt>
              <dd>
                {completos}
                <span> de {contados}</span>
              </dd>
            </div>
            <div>
              <dt>{habito ? "Aproveitamento" : "Média do mês"}</dt>
              <dd>{media}%</dd>
            </div>
          </dl>
        </div>

        <div className="calendario__grade" role="grid" aria-label={`Dias de ${nomeMes}`}>
          {[1, 2, 3, 4, 5, 6, 0].map((d) => (
            <div key={d} className="calendario__semana" role="columnheader">
              {DIAS_CURTOS[d]}
            </div>
          ))}

          {dias.map((data) => {
            const doMes = data.startsWith(mes);
            const futuro = data > hoje;
            const numero = deISO(data).getDate();

            if (!doMes) return <div key={data} className="calendario__dia calendario__dia--fora" aria-hidden="true" />;

            let classe: string;
            let dica: string;
            let conteudo = null;

            if (habito) {
              const vale = valeNoDia(habito, data);
              const valor = valorNoDia(registros, data, habito.id);
              const feito = valor >= habito.meta;
              classe = `cor--${habito.cor} ${!vale || futuro ? "calendario__dia--sem" : ""}`;
              dica = !vale ? "Fora do dia" : futuro ? "Ainda não chegou" : textoDaMeta(habito, valor);
              if (vale && !futuro) {
                conteudo = (
                  <span
                    className={`calendario__marca ${feito ? "calendario__marca--feito" : valor > 0 ? "calendario__marca--parcial" : ""}`}
                    style={{ "--parte": `${Math.min(valor / habito.meta, 1) * 100}%` } as CSSProperties}
                  >
                    {feito && <Check size={13} strokeWidth={3.4} />}
                  </span>
                );
              }
            } else {
              const p = progressoDoDia(habitos, registros, data);
              const sem = futuro || p.total === 0;
              classe = sem ? "calendario__dia--sem" : `calendario__dia--nivel-${nivel(p.fracao)}`;
              dica = futuro ? "Ainda não chegou" : p.total === 0 ? "Sem hábitos" : `${p.feitos} de ${p.total} hábitos`;
              if (!sem) conteudo = <span className="calendario__porcentagem">{Math.round(p.fracao * 100)}%</span>;
            }

            return (
              <button
                key={data}
                type="button"
                role="gridcell"
                className={`calendario__dia ${classe} ${data === hoje ? "calendario__dia--hoje" : ""}`}
                disabled={futuro}
                data-dica={`${dataCurta(data)}: ${dica}`}
                aria-label={`${dataCurta(data)}: ${dica}`}
                onClick={() => navegar(data === hoje ? "/" : `/?dia=${data}`)}
              >
                <span className="calendario__numero">{numero}</span>
                {conteudo}
              </button>
            );
          })}
        </div>

        <div className="calendario__legenda" aria-hidden="true">
          {habito ? (
            <>
              <span className={`cor--${habito.cor}`}>
                <i className="calendario__marca calendario__marca--feito" /> Feito
              </span>
              <span className={`cor--${habito.cor}`}>
                <i className="calendario__marca calendario__marca--parcial" style={{ "--parte": "50%" } as CSSProperties} /> Em parte
              </span>
              <span className={`cor--${habito.cor}`}>
                <i className="calendario__marca" /> Não feito
              </span>
            </>
          ) : (
            <>
              <span>Menos</span>
              {[0, 1, 2, 3, 4].map((n) => (
                <i key={n} className={`calendario__amostra calendario__dia--nivel-${n}`} />
              ))}
              <span>Mais</span>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
