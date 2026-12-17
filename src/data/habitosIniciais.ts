import type { DadosSalvos, Habito, Registros } from "../types/habito";
import { hojeISO, somarDias } from "../utils/datas";
import { valeNoDia } from "../utils/habitos";

const TODOS = [0, 1, 2, 3, 4, 5, 6];
const UTEIS = [1, 2, 3, 4, 5];

/** Hábitos comuns do dia a dia, usados na primeira visita. */
function habitosDeExemplo(criadoEm: string): Habito[] {
  const base = { descricao: "", criadoEm, pausado: false, unidade: "" };

  return [
    { ...base, id: "agua", nome: "Beber água", icone: "agua", cor: "agua", meta: 8, unidade: "copos", dias: TODOS, periodo: "qualquer", descricao: "Um copo a cada uma ou duas horas." },
    { ...base, id: "dentes", nome: "Escovar os dentes", icone: "dentes", cor: "azul", meta: 3, unidade: "vezes", dias: TODOS, periodo: "qualquer", descricao: "Depois do café, do almoço e antes de dormir." },
    { ...base, id: "cama", nome: "Arrumar a cama", icone: "cama", cor: "violeta", meta: 1, dias: TODOS, periodo: "manha" },
    { ...base, id: "alongar", nome: "Alongar o corpo", icone: "sol", cor: "amarelo", meta: 1, dias: UTEIS, periodo: "manha", descricao: "Cinco minutos logo depois de acordar." },
    { ...base, id: "exercicio", nome: "Fazer exercício", icone: "peso", cor: "laranja", meta: 1, dias: [1, 3, 5], periodo: "tarde", descricao: "Pelo menos 30 minutos." },
    { ...base, id: "fruta", nome: "Comer frutas", icone: "maca", cor: "verde", meta: 2, unidade: "porções", dias: TODOS, periodo: "tarde" },
    { ...base, id: "caminhar", nome: "Caminhar", icone: "passos", cor: "agua", meta: 1, dias: [0, 6], periodo: "tarde", descricao: "Uma volta de 20 minutos no fim de semana." },
    { ...base, id: "ler", nome: "Ler", icone: "livro", cor: "rosa", meta: 10, unidade: "páginas", dias: TODOS, periodo: "noite" },
    { ...base, id: "meditar", nome: "Meditar", icone: "flor", cor: "violeta", meta: 1, dias: TODOS, periodo: "noite", descricao: "Dez minutos de respiração." },
    { ...base, id: "telas", nome: "Desligar as telas antes de dormir", icone: "semTela", cor: "vermelho", meta: 1, dias: TODOS, periodo: "noite", descricao: "Celular longe 30 minutos antes de deitar." },
  ];
}

/** Gerador de números "aleatórios" que dá sempre o mesmo resultado. */
function sorteio(semente: number) {
  let estado = semente;
  return () => {
    estado = (estado * 1664525 + 1013904223) % 4294967296;
    return estado / 4294967296;
  };
}

// Chance de cada hábito ter sido cumprido em um dia do exemplo
const CHANCE: Record<string, number> = {
  agua: 0.7,
  dentes: 0.85,
  cama: 0.8,
  alongar: 0.6,
  exercicio: 0.75,
  fruta: 0.65,
  caminhar: 0.7,
  ler: 0.6,
  meditar: 0.5,
  telas: 0.4,
};

/** Dados de exemplo: dez hábitos e as últimas 16 semanas preenchidas. */
export function dadosDeExemplo(hoje = hojeISO()): DadosSalvos {
  const inicio = somarDias(hoje, -111);
  const habitos = habitosDeExemplo(inicio);
  const registros: Registros = {};
  const aleatorio = sorteio(17);

  for (let data = inicio; data < hoje; data = somarDias(data, 1)) {
    const doDia: Record<string, number> = {};
    // Alguns dias são melhores que outros, e alguns são perfeitos
    const animo = 0.8 + aleatorio() * 0.5;
    const perfeito = aleatorio() < 0.14 || data >= somarDias(hoje, -2);

    for (const habito of habitos) {
      if (!valeNoDia(habito, data)) continue;
      const sorte = aleatorio();
      if (perfeito || sorte < CHANCE[habito.id] * animo) {
        doDia[habito.id] = habito.meta;
      } else if (habito.meta > 1 && sorte < 0.95) {
        doDia[habito.id] = Math.floor(aleatorio() * habito.meta);
      }
    }

    registros[data] = doDia;
  }

  // Hoje começa com algumas coisas já feitas
  registros[hoje] = { dentes: 1, cama: 1, agua: 3 };

  return { versao: 1, habitos, registros };
}
