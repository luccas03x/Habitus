import { ChevronLeft, ChevronRight } from "lucide-react";
import { useHabitos } from "../../contexts/habitosContexto";
import { DIAS_CURTOS, deISO, hojeISO, inicioDaSemana, somarDias } from "../../utils/datas";
import { habitosDoDia, progressoDoDia } from "../../utils/habitos";
import { AnelDoDia } from "../AnelDoDia/AnelDoDia";
import "./SemanaDias.css";

type SemanaDiasProps = {
  selecionado: string;
  aoSelecionar: (data: string) => void;
};

/** A semana do dia escolhido, com um anel pequeno em cada dia. */
export function SemanaDias({ selecionado, aoSelecionar }: Readonly<SemanaDiasProps>) {
  const { habitos, registros } = useHabitos();
  const hoje = hojeISO();
  const inicio = inicioDaSemana(selecionado);
  const dias = Array.from({ length: 7 }, (_, i) => somarDias(inicio, i));

  return (
    <div className="semana">
      <button
        className="botao-icone"
        type="button"
        aria-label="Semana anterior"
        onClick={() => aoSelecionar(somarDias(selecionado, -7))}
      >
        <ChevronLeft size={20} />
      </button>

      <ol className="semana__dias">
        {dias.map((data) => {
          const progresso = progressoDoDia(habitos, registros, data);
          const futuro = data > hoje;
          return (
            <li key={data}>
              <button
                type="button"
                className={`semana__dia ${data === selecionado ? "semana__dia--atual" : ""} ${data === hoje ? "semana__dia--hoje" : ""}`}
                aria-current={data === selecionado ? "date" : undefined}
                aria-label={`${DIAS_CURTOS[deISO(data).getDay()]} ${deISO(data).getDate()}${
                  futuro ? "" : `: ${progresso.feitos} de ${progresso.total} hábitos`
                }`}
                onClick={() => aoSelecionar(data)}
              >
                <span className="semana__nome">{DIAS_CURTOS[deISO(data).getDay()]}</span>
                <AnelDoDia
                  habitos={futuro ? [] : habitosDoDia(habitos, data)}
                  registros={registros}
                  data={data}
                  tamanho={36}
                  espessura={5}
                />
                <span className="semana__numero">{deISO(data).getDate()}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <button
        className="botao-icone"
        type="button"
        aria-label="Próxima semana"
        disabled={somarDias(inicio, 7) > hoje}
        onClick={() => {
          const proximo = somarDias(selecionado, 7);
          aoSelecionar(proximo > hoje ? hoje : proximo);
        }}
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
