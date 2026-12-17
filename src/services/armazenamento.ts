import { dadosDeExemplo } from "../data/habitosIniciais";
import type { DadosSalvos, Habito } from "../types/habito";
import { NOMES_ICONES } from "../utils/icones";

const CHAVE = "habitus:dados";
const CORES = ["azul", "laranja", "agua", "amarelo", "rosa", "verde", "violeta", "vermelho"];
const PERIODOS = ["manha", "tarde", "noite", "qualquer"];

/** Carrega os dados do navegador. Na primeira visita, usa os hábitos de exemplo. */
export function carregarDados(): DadosSalvos {
  try {
    const texto = localStorage.getItem(CHAVE);
    if (texto) return validarDados(JSON.parse(texto));
  } catch {
    // Dados corrompidos ou localStorage indisponível: começa com o exemplo
  }
  return dadosDeExemplo();
}

export function salvarDados(dados: DadosSalvos): boolean {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
    return true;
  } catch {
    return false;
  }
}

function ehHabito(item: unknown): item is Habito {
  if (!item || typeof item !== "object") return false;
  const h = item as Record<string, unknown>;
  return (
    typeof h.id === "string" &&
    typeof h.nome === "string" &&
    h.nome.trim() !== "" &&
    typeof h.meta === "number" &&
    h.meta >= 1 &&
    Array.isArray(h.dias) &&
    h.dias.every((d) => Number.isInteger(d) && d >= 0 && d <= 6) &&
    typeof h.criadoEm === "string"
  );
}

/**
 * Confere um arquivo de dados (salvo ou importado) e corrige o que der.
 * Lança um erro com a explicação se o arquivo não for do Habitus.
 */
export function validarDados(bruto: unknown): DadosSalvos {
  if (!bruto || typeof bruto !== "object") throw new Error("O arquivo não tem dados do Habitus.");
  const dados = bruto as Record<string, unknown>;
  if (!Array.isArray(dados.habitos) || typeof dados.registros !== "object" || dados.registros === null) {
    throw new Error("O arquivo não tem dados do Habitus.");
  }

  const habitos = dados.habitos.filter(ehHabito).map((h) => ({
    ...h,
    descricao: typeof h.descricao === "string" ? h.descricao : "",
    unidade: typeof h.unidade === "string" ? h.unidade : "",
    icone: NOMES_ICONES.includes(h.icone) ? h.icone : "brilho",
    cor: CORES.includes(h.cor) ? h.cor : "verde",
    periodo: PERIODOS.includes(h.periodo) ? h.periodo : "qualquer",
    meta: Math.min(Math.round(h.meta), 99),
    pausado: h.pausado === true,
  })) as Habito[];

  if (habitos.length !== dados.habitos.length) {
    throw new Error("Alguns hábitos do arquivo estão incompletos.");
  }

  const registros: DadosSalvos["registros"] = {};
  for (const [data, valores] of Object.entries(dados.registros as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !valores || typeof valores !== "object") continue;
    const doDia: Record<string, number> = {};
    for (const [id, valor] of Object.entries(valores as Record<string, unknown>)) {
      if (typeof valor === "number" && valor > 0) doDia[id] = Math.round(valor);
    }
    registros[data] = doDia;
  }

  return { versao: 1, habitos, registros };
}
