import { createContext, useContext } from "react";
import type { DadosSalvos, Habito, HabitoNovo, Registros } from "../types/habito";

export type HabitosContextType = {
  habitos: Habito[];
  registros: Registros;
  criarHabito: (novo: HabitoNovo) => Habito;
  editarHabito: (id: string, alteracoes: HabitoNovo) => void;
  alternarPausa: (id: string) => void;
  excluirHabito: (id: string) => void;
  /** Define a quantidade feita de um hábito numa data. */
  definirValor: (data: string, id: string, valor: number) => void;
  importarDados: (dados: DadosSalvos) => void;
  limparHistorico: () => void;
  restaurarExemplo: () => void;
  apagarTudo: () => void;
};

export const HabitosContext = createContext<HabitosContextType | null>(null);

export function useHabitos() {
  const contexto = useContext(HabitosContext);
  if (!contexto) throw new Error("useHabitos deve ser usado dentro de HabitosProvider.");
  return contexto;
}
