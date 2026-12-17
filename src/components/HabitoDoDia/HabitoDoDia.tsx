import { Check, Flame, Minus, Plus } from "lucide-react";
import type { Habito } from "../../types/habito";
import { textoDaMeta } from "../../utils/habitos";
import { IconeHabito } from "../IconeHabito/IconeHabito";
import "./HabitoDoDia.css";

type HabitoDoDiaProps = {
  habito: Habito;
  valor: number;
  sequencia: number;
  bloqueado: boolean;
  aoDefinir: (valor: number) => void;
};

/** Um hábito na página Hoje: marcar como feito ou contar até a meta. */
export function HabitoDoDia({ habito, valor, sequencia, bloqueado, aoDefinir }: Readonly<HabitoDoDiaProps>) {
  const feito = valor >= habito.meta;
  const contagem = habito.meta > 1;

  return (
    <li className={`habito-dia cor--${habito.cor} ${feito ? "habito-dia--feito" : ""}`}>
      <IconeHabito habito={habito} />

      <div className="habito-dia__texto">
        <h3>{habito.nome}</h3>
        <p>
          <span>{textoDaMeta(habito, valor)}</span>
          {sequencia >= 2 && (
            <span className="habito-dia__sequencia" title={`${sequencia} dias seguidos`}>
              <Flame size={14} aria-hidden="true" />
              {sequencia} dias seguidos
            </span>
          )}
        </p>
        {habito.descricao && <p className="habito-dia__descricao">{habito.descricao}</p>}

        {contagem && habito.meta <= 12 && (
          <div className="habito-dia__pontos" aria-hidden="true">
            {Array.from({ length: habito.meta }, (_, i) => (
              <span key={i} className={i < valor ? "cheio" : ""} />
            ))}
          </div>
        )}
        {contagem && habito.meta > 12 && (
          <div className="habito-dia__barra" aria-hidden="true">
            <span style={{ width: `${Math.min(valor / habito.meta, 1) * 100}%` }} />
          </div>
        )}
      </div>

      {contagem ? (
        <div className="habito-dia__contador">
          <button
            type="button"
            className="habito-dia__mais-menos"
            aria-label={`Tirar 1 de ${habito.nome}`}
            disabled={bloqueado || valor === 0}
            onClick={() => aoDefinir(Math.min(valor, habito.meta) - 1)}
          >
            <Minus size={16} />
          </button>
          <button
            type="button"
            className="habito-dia__mais-menos habito-dia__mais"
            aria-label={feito ? `${habito.nome}: meta cumprida` : `Somar 1 em ${habito.nome}`}
            disabled={bloqueado || feito}
            onClick={() => aoDefinir(valor + 1)}
          >
            {feito ? <Check size={18} strokeWidth={3} /> : <Plus size={18} />}
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="habito-dia__check"
          aria-pressed={feito}
          aria-label={feito ? `Desmarcar ${habito.nome}` : `Marcar ${habito.nome} como feito`}
          disabled={bloqueado}
          onClick={() => aoDefinir(feito ? 0 : 1)}
        >
          <Check size={20} strokeWidth={3} />
        </button>
      )}
    </li>
  );
}
