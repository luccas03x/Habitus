import { Moon } from "lucide-react";
import { useTema } from "../../hooks/useTema";
import "./ThemeSwitch.css";

export function ThemeSwitch() {
  const { tema, alternarTema } = useTema();
  const escuro = tema === "escuro";

  return (
    <button className="tema" type="button" role="switch" aria-checked={escuro} onClick={alternarTema}>
      <Moon size={18} />
      <span>Modo escuro</span>
      <span className="tema__trilho" aria-hidden="true">
        <span className="tema__bolinha" />
      </span>
    </button>
  );
}
