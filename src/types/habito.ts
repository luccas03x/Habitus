import type { NomeIcone } from "../utils/icones";

/** Cores dos hábitos (uma das 8 do conjunto em styles/variables.css). */
export type CorHabito =
  | "azul"
  | "laranja"
  | "agua"
  | "amarelo"
  | "rosa"
  | "verde"
  | "violeta"
  | "vermelho";

/** Parte do dia em que o hábito costuma ser feito. */
export type Periodo = "manha" | "tarde" | "noite" | "qualquer";

export interface Habito {
  id: string;
  nome: string;
  descricao: string;
  icone: NomeIcone;
  cor: CorHabito;
  /** Quantas vezes por dia (1 = só marcar como feito). */
  meta: number;
  /** Unidade da meta, como "copos" ou "páginas". */
  unidade: string;
  /** Dias da semana em que o hábito vale (0 = domingo ... 6 = sábado). */
  dias: number[];
  periodo: Periodo;
  /** Data (AAAA-MM-DD) em que o hábito começou a valer. */
  criadoEm: string;
  pausado: boolean;
}

export type HabitoNovo = Omit<Habito, "id" | "criadoEm" | "pausado">;

/** Registros por dia: { "2026-12-17": { idDoHabito: quantidade } } */
export type Registros = Record<string, Record<string, number>>;

export interface DadosSalvos {
  versao: 1;
  habitos: Habito[];
  registros: Registros;
}
