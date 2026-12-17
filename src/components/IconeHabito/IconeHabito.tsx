import { createElement } from "react";
import type { Habito } from "../../types/habito";
import { iconeDoHabito } from "../../utils/icones";
import "./IconeHabito.css";

type IconeHabitoProps = {
  habito: Pick<Habito, "icone" | "cor">;
  tamanho?: "normal" | "pequeno";
};

export function IconeHabito({ habito, tamanho = "normal" }: Readonly<IconeHabitoProps>) {
  return (
    <span className={`icone-habito icone-habito--${tamanho} cor--${habito.cor}`} aria-hidden="true">
      {createElement(iconeDoHabito(habito.icone), { size: tamanho === "pequeno" ? 16 : 20, strokeWidth: 2.1 })}
    </span>
  );
}
