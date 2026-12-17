import type { ReactNode } from "react";
import type { Habito, Registros } from "../../types/habito";
import { textoDaMeta, valorNoDia } from "../../utils/habitos";
import "./AnelDoDia.css";

type AnelDoDiaProps = {
  habitos: Habito[];
  registros: Registros;
  data: string;
  tamanho: number;
  espessura: number;
  /** Pontas arredondadas e espaço maior entre os pedaços (para o anel grande). */
  grande?: boolean;
  children?: ReactNode;
};

/**
 * O anel do dia: um pedaço para cada hábito, na cor do hábito.
 * Cada pedaço vai se completando conforme a meta do dia é cumprida.
 */
export function AnelDoDia({
  habitos,
  registros,
  data,
  tamanho,
  espessura,
  grande = false,
  children,
}: Readonly<AnelDoDiaProps>) {
  const raio = (tamanho - espessura) / 2;
  const circunferencia = 2 * Math.PI * raio;
  const total = habitos.length;
  const fatia = total > 0 ? circunferencia / total : circunferencia;

  // Com pontas arredondadas, cada ponta "cresce" metade da espessura além do traço
  const arredondar = grande && total > 1 && fatia > espessura * 1.8;
  const espaco = total > 1 ? (arredondar ? Math.min(8, fatia * 0.12) : Math.max(1.6, fatia * 0.08)) : 0;
  const comprimento = Math.max(fatia - espaco - (arredondar ? espessura : 0), 0.01);
  const pontaInicial = espaco / 2 + (arredondar ? espessura / 2 : 0);

  return (
    <div className="anel" style={{ width: tamanho, height: tamanho }}>
      <svg width={tamanho} height={tamanho} viewBox={`0 0 ${tamanho} ${tamanho}`} aria-hidden="true">
        <g transform={`rotate(-90 ${tamanho / 2} ${tamanho / 2})`}>
          {total === 0 && (
            <circle
              className="anel__vazio"
              cx={tamanho / 2}
              cy={tamanho / 2}
              r={raio}
              strokeWidth={espessura}
              fill="none"
            />
          )}
          {habitos.map((habito, i) => {
            const fracao = Math.min(valorNoDia(registros, data, habito.id) / habito.meta, 1);
            const inicio = i * fatia + pontaInicial;
            const props = {
              cx: tamanho / 2,
              cy: tamanho / 2,
              r: raio,
              fill: "none",
              strokeWidth: espessura,
              strokeLinecap: arredondar ? ("round" as const) : ("butt" as const),
              strokeDashoffset: -inicio,
            };

            return (
              <g key={habito.id} className={`cor--${habito.cor}`}>
                <title>{`${habito.nome}: ${textoDaMeta(habito, valorNoDia(registros, data, habito.id))}`}</title>
                <circle {...props} className="anel__trilho" strokeDasharray={`${comprimento} ${circunferencia}`} />
                <circle
                  {...props}
                  className="anel__progresso"
                  strokeDasharray={`${fracao * comprimento} ${circunferencia}`}
                  opacity={fracao > 0 ? 1 : 0}
                />
              </g>
            );
          })}
        </g>
      </svg>
      {children && <div className="anel__centro">{children}</div>}
    </div>
  );
}
