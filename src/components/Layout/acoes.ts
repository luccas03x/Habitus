import { useOutletContext } from "react-router-dom";
import type { Habito } from "../../types/habito";

export type AcoesDoLayout = {
  abrirNovoHabito: () => void;
  abrirEdicao: (habito: Habito) => void;
};

/** Abre os modais do Layout a partir de qualquer página. */
export function useAcoes() {
  return useOutletContext<AcoesDoLayout>();
}
