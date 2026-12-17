import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { dadosDeExemplo } from "../data/habitosIniciais";
import { carregarDados, salvarDados } from "../services/armazenamento";
import type { DadosSalvos, HabitoNovo } from "../types/habito";
import { hojeISO } from "../utils/datas";
import { criarId, progressoDoDia } from "../utils/habitos";
import { HabitosContext } from "./habitosContexto";
import { useToast } from "./toastContexto";

export function HabitosProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [dados, setDados] = useState<DadosSalvos>(carregarDados);
  const { mostrarToast } = useToast();
  const avisouErro = useRef(false);

  // Salva no navegador sempre que algo muda
  useEffect(() => {
    if (!salvarDados(dados) && !avisouErro.current) {
      avisouErro.current = true;
      mostrarToast("Não deu para salvar neste navegador. As mudanças valem até fechar a página.", "erro");
    }
  }, [dados, mostrarToast]);

  const criarHabito = useCallback((novo: HabitoNovo) => {
    const habito = { ...novo, id: criarId(), criadoEm: hojeISO(), pausado: false };
    setDados((atual) => ({ ...atual, habitos: [...atual.habitos, habito] }));
    return habito;
  }, []);

  const editarHabito = useCallback((id: string, alteracoes: HabitoNovo) => {
    setDados((atual) => ({
      ...atual,
      habitos: atual.habitos.map((h) => (h.id === id ? { ...h, ...alteracoes } : h)),
    }));
  }, []);

  const alternarPausa = useCallback((id: string) => {
    setDados((atual) => ({
      ...atual,
      habitos: atual.habitos.map((h) => (h.id === id ? { ...h, pausado: !h.pausado } : h)),
    }));
  }, []);

  const excluirHabito = useCallback((id: string) => {
    setDados((atual) => {
      const registros: DadosSalvos["registros"] = {};
      for (const [data, valores] of Object.entries(atual.registros)) {
        const resto = { ...valores };
        delete resto[id];
        registros[data] = resto;
      }
      return { ...atual, habitos: atual.habitos.filter((h) => h.id !== id), registros };
    });
  }, []);

  const definirValor = useCallback(
    (data: string, id: string, valor: number) => {
      const antes = progressoDoDia(dados.habitos, dados.registros, data);
      const registros = {
        ...dados.registros,
        [data]: { ...dados.registros[data], [id]: Math.max(0, valor) },
      };
      const depois = progressoDoDia(dados.habitos, registros, data);
      setDados({ ...dados, registros });

      // Comemora quando o dia fica completo
      if (depois.total > 0 && depois.feitos === depois.total && antes.feitos < antes.total) {
        mostrarToast(
          data === hojeISO() ? "Dia completo! Todos os hábitos de hoje estão feitos." : "Dia completo!",
          "festa",
        );
      }
    },
    [dados, mostrarToast],
  );

  const importarDados = useCallback((novos: DadosSalvos) => setDados(novos), []);
  const limparHistorico = useCallback(() => setDados((atual) => ({ ...atual, registros: {} })), []);
  const restaurarExemplo = useCallback(() => setDados(dadosDeExemplo()), []);
  const apagarTudo = useCallback(() => setDados({ versao: 1, habitos: [], registros: {} }), []);

  const valor = useMemo(
    () => ({
      habitos: dados.habitos,
      registros: dados.registros,
      criarHabito,
      editarHabito,
      alternarPausa,
      excluirHabito,
      definirValor,
      importarDados,
      limparHistorico,
      restaurarExemplo,
      apagarTudo,
    }),
    [dados, criarHabito, editarHabito, alternarPausa, excluirHabito, definirValor, importarDados, limparHistorico, restaurarExemplo, apagarTudo],
  );

  return <HabitosContext.Provider value={valor}>{children}</HabitosContext.Provider>;
}
