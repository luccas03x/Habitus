import { Menu, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import type { Habito } from "../../types/habito";
import { HabitModal } from "../HabitModal/HabitModal";
import { Logo } from "../Logo/Logo";
import { SettingsModal } from "../SettingsModal/SettingsModal";
import { Sidebar } from "../Sidebar/Sidebar";
import type { AcoesDoLayout } from "./acoes";
import "./Layout.css";

type ModalAberto = { tipo: "habito"; habito?: Habito } | { tipo: "config" } | null;

export function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [modal, setModal] = useState<ModalAberto>(null);
  const { pathname } = useLocation();

  // Volta ao topo ao trocar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Fecha o menu do celular com Esc
  useEffect(() => {
    if (!menuAberto) return;
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [menuAberto]);

  const acoes = useMemo<AcoesDoLayout>(
    () => ({
      abrirNovoHabito: () => setModal({ tipo: "habito" }),
      abrirEdicao: (habito) => setModal({ tipo: "habito", habito }),
    }),
    [],
  );

  return (
    <div className="layout">
      <Sidebar
        aberto={menuAberto}
        aoNavegar={() => setMenuAberto(false)}
        aoNovoHabito={() => {
          setMenuAberto(false);
          acoes.abrirNovoHabito();
        }}
        aoConfiguracoes={() => {
          setMenuAberto(false);
          setModal({ tipo: "config" });
        }}
      />
      {menuAberto && <div className="layout__fundo" onClick={() => setMenuAberto(false)} aria-hidden="true" />}

      <header className="layout__topo">
        <button
          className="botao-icone"
          type="button"
          aria-label="Abrir menu"
          aria-controls="menu-principal"
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto(true)}
        >
          <Menu size={22} />
        </button>
        <div className="layout__marca">
          <Logo tamanho={30} />
          <strong>Habitus</strong>
        </div>
        <button className="botao-icone" type="button" aria-label="Novo hábito" onClick={acoes.abrirNovoHabito}>
          <Plus size={22} />
        </button>
      </header>

      <main className="layout__conteudo">
        <Outlet context={acoes} />
      </main>

      {modal?.tipo === "habito" && <HabitModal habito={modal.habito} aoFechar={() => setModal(null)} />}
      {modal?.tipo === "config" && <SettingsModal aoFechar={() => setModal(null)} />}
    </div>
  );
}
