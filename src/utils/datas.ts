/**
 * As datas são guardadas como texto "AAAA-MM-DD" no horário local,
 * para que "hoje" seja o mesmo dia que a pessoa vê no relógio.
 */

export function paraISO(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function deISO(iso: string): Date {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

export function hojeISO(): string {
  return paraISO(new Date());
}

export function somarDias(iso: string, dias: number): string {
  const data = deISO(iso);
  data.setDate(data.getDate() + dias);
  return paraISO(data);
}

export function diferencaEmDias(de: string, ate: string): number {
  return Math.round((deISO(ate).getTime() - deISO(de).getTime()) / 86_400_000);
}

export function diaDaSemana(iso: string): number {
  return deISO(iso).getDay();
}

/** Segunda-feira da semana da data. */
export function inicioDaSemana(iso: string): string {
  const deslocamento = (diaDaSemana(iso) + 6) % 7;
  return somarDias(iso, -deslocamento);
}

export function ehDataValida(texto: string | null): texto is string {
  return !!texto && /^\d{4}-\d{2}-\d{2}$/.test(texto) && !Number.isNaN(deISO(texto).getTime());
}

export const DIAS_CURTOS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export const DIAS_LETRA = ["D", "S", "T", "Q", "Q", "S", "S"];
export const DIAS_LONGOS = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];
export const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

/** "quinta-feira, 17 de dezembro" */
export function dataPorExtenso(iso: string): string {
  const data = deISO(iso);
  return `${DIAS_LONGOS[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}`;
}

/** "17 dez" */
export function dataCurta(iso: string): string {
  const data = deISO(iso);
  return `${data.getDate()} ${MESES[data.getMonth()].slice(0, 3)}`;
}

/** "Hoje", "Ontem", "Amanhã" ou o dia da semana com inicial maiúscula. */
export function nomeDoDia(iso: string, hoje = hojeISO()): string {
  const diferenca = diferencaEmDias(hoje, iso);
  if (diferenca === 0) return "Hoje";
  if (diferenca === -1) return "Ontem";
  if (diferenca === 1) return "Amanhã";
  const nome = DIAS_LONGOS[diaDaSemana(iso)];
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

/** Lista de datas de "de" até "ate", incluindo as duas. */
export function intervalo(de: string, ate: string): string[] {
  const datas: string[] = [];
  for (let data = de; data <= ate; data = somarDias(data, 1)) datas.push(data);
  return datas;
}
