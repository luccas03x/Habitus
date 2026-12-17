import { CalendarDays, ChartColumn, ListChecks, Plus, Settings, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useHabitos } from "../../contexts/habitosContexto";
import { hojeISO } from "../../utils/datas";
import { progressoDoDia } from "../../utils/habitos";
import { Logo } from "../Logo/Logo";
import { ThemeSwitch } from "../ThemeSwitch/ThemeSwitch";
import "./Sidebar.css";

type SidebarProps = {
  aberto: boolean;
  aoNavegar: () => void;
  aoNovoHabito: () => void;
  aoConfiguracoes: () => void;
};

export function Sidebar({ aberto, aoNavegar, aoNovoHabito, aoConfiguracoes }: Readonly<SidebarProps>) {
  const { habitos, registros } = useHabitos();
  const hoje = progressoDoDia(habitos, registros, hojeISO());
  const ativos = habitos.filter((h) => !h.pausado).length;

  const links = [
    { para: "/", nome: "Hoje", icone: Sun, contador: hoje.total > 0 ? `${hoje.feitos}/${hoje.total}` : "" },
    { para: "/calendario", nome: "Calendário", icone: CalendarDays, contador: "" },
    { para: "/progresso", nome: "Progresso", icone: ChartColumn, contador: "" },
    { para: "/habitos", nome: "Hábitos", icone: ListChecks, contador: ativos > 0 ? String(ativos) : "" },
  ];

  return (
    <aside id="menu-principal" className={`sidebar ${aberto ? "sidebar--aberto" : ""}`}>
      <div className="sidebar__marca">
        <Logo tamanho={42} />
        <div>
          <strong>Habitus</strong>
          <span>Seus hábitos, dia a dia</span>
        </div>
      </div>

      <button className="sidebar__novo" type="button" onClick={aoNovoHabito}>
        <Plus size={18} />
        Novo hábito
      </button>

      <nav aria-label="Páginas">
        <ul className="sidebar__links">
          {links.map(({ para, nome, icone: Icone, contador }) => (
            <li key={para}>
              <NavLink to={para} end className="sidebar__link" onClick={aoNavegar}>
                <Icone size={19} />
                <span>{nome}</span>
                {contador && <small>{contador}</small>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__rodape">
        <ThemeSwitch />
        <button className="sidebar__link" type="button" onClick={aoConfiguracoes}>
          <Settings size={19} />
          <span>Configurações</span>
        </button>
      </div>
    </aside>
  );
}
