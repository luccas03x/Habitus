import type { Habito, Periodo, Registros } from "../types/habito";
import { diaDaSemana, hojeISO, somarDias } from "./datas";

export const PERIODOS: { id: Periodo; nome: string }[] = [
  { id: "manha", nome: "Manhã" },
  { id: "tarde", nome: "Tarde" },
  { id: "noite", nome: "Noite" },
  { id: "qualquer", nome: "Qualquer hora" },
];

/** O hábito vale nessa data? (ativo, já criado e num dia da semana escolhido) */
export function valeNoDia(habito: Habito, data: string): boolean {
  return !habito.pausado && habito.criadoEm <= data && habito.dias.includes(diaDaSemana(data));
}

export function habitosDoDia(habitos: Habito[], data: string): Habito[] {
  return habitos.filter((habito) => valeNoDia(habito, data));
}

export function valorNoDia(registros: Registros, data: string, id: string): number {
  return registros[data]?.[id] ?? 0;
}

export function feitoNoDia(habito: Habito, registros: Registros, data: string): boolean {
  return valorNoDia(registros, data, habito.id) >= habito.meta;
}

export interface ProgressoDoDia {
  feitos: number;
  total: number;
  /** De 0 a 1. Conta metas pela metade (4 de 8 copos = meio hábito). */
  fracao: number;
}

export function progressoDoDia(habitos: Habito[], registros: Registros, data: string): ProgressoDoDia {
  const doDia = habitosDoDia(habitos, data);
  if (doDia.length === 0) return { feitos: 0, total: 0, fracao: 0 };

  let feitos = 0;
  let soma = 0;
  for (const habito of doDia) {
    const parte = Math.min(valorNoDia(registros, data, habito.id) / habito.meta, 1);
    soma += parte;
    if (parte >= 1) feitos += 1;
  }

  return { feitos, total: doDia.length, fracao: soma / doDia.length };
}

/**
 * Sequência atual: quantos dias seguidos (entre os dias em que o hábito vale)
 * ele foi cumprido. Se hoje ainda não foi feito, a sequência de ontem continua valendo.
 */
export function sequenciaAtual(habito: Habito, registros: Registros, hoje = hojeISO()): number {
  let data = hoje;
  if (valeNoDia(habito, data) && !feitoNoDia(habito, registros, data)) data = somarDias(data, -1);

  let sequencia = 0;
  while (data >= habito.criadoEm) {
    if (valeNoDia(habito, data)) {
      if (!feitoNoDia(habito, registros, data)) break;
      sequencia += 1;
    }
    data = somarDias(data, -1);
  }
  return sequencia;
}

export function melhorSequencia(habito: Habito, registros: Registros, hoje = hojeISO()): number {
  let melhor = 0;
  let atual = 0;
  for (let data = habito.criadoEm; data <= hoje; data = somarDias(data, 1)) {
    if (!valeNoDia(habito, data)) continue;
    if (feitoNoDia(habito, registros, data)) {
      atual += 1;
      melhor = Math.max(melhor, atual);
    } else if (data < hoje) {
      atual = 0;
    }
  }
  return melhor;
}

/** Porcentagem (0 a 1) dos dias em que o hábito valia e foi cumprido, nos últimos N dias. */
export function taxaDoHabito(
  habito: Habito,
  registros: Registros,
  dias: number,
  hoje = hojeISO(),
): number | null {
  let previstos = 0;
  let cumpridos = 0;
  for (let i = 0; i < dias; i++) {
    const data = somarDias(hoje, -i);
    if (!valeNoDia(habito, data)) continue;
    // Hoje só conta se já foi feito: o dia ainda não acabou
    if (data === hoje && !feitoNoDia(habito, registros, data)) continue;
    previstos += 1;
    if (feitoNoDia(habito, registros, data)) cumpridos += 1;
  }
  return previstos === 0 ? null : cumpridos / previstos;
}

/** Texto da frequência: "Todos os dias", "Dias úteis", "Seg, Qua e Sex"... */
export function textoDaFrequencia(dias: number[]): string {
  const ordenados = [...dias].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  if (ordenados.length === 7) return "Todos os dias";
  if (ordenados.length === 5 && [1, 2, 3, 4, 5].every((d) => ordenados.includes(d))) return "Dias úteis";
  if (ordenados.length === 2 && ordenados.includes(0) && ordenados.includes(6)) return "Fins de semana";

  const nomes = ordenados.map((d) => ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"][d]);
  if (nomes.length === 1) return `Só ${nomes[0]}`;
  return `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`;
}

/** "3 de 8 copos" ou "Feito" / "A fazer" para metas de uma vez só. */
export function textoDaMeta(habito: Habito, valor: number): string {
  if (habito.meta === 1) return valor >= 1 ? "Feito" : "Uma vez no dia";
  const unidade = habito.unidade.trim() || "vezes";
  return `${Math.min(valor, habito.meta)} de ${habito.meta} ${unidade}`;
}

export function criarId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Quantos dias seguidos, até hoje, todos os hábitos do dia foram cumpridos. */
export function diasCompletosSeguidos(habitos: Habito[], registros: Registros, hoje = hojeISO()): number {
  const inicio = habitos.reduce((menor, h) => (h.criadoEm < menor ? h.criadoEm : menor), hoje);
  let data = hoje;
  const dePrimeiro = progressoDoDia(habitos, registros, data);
  if (dePrimeiro.feitos < dePrimeiro.total) data = somarDias(data, -1);

  let seguidos = 0;
  while (data >= inicio) {
    const { feitos, total } = progressoDoDia(habitos, registros, data);
    if (total > 0) {
      if (feitos < total) break;
      seguidos += 1;
    }
    data = somarDias(data, -1);
  }
  return seguidos;
}
