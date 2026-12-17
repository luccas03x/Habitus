import { HashRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { HabitosProvider } from "./contexts/HabitosContext";
import { ToastProvider } from "./contexts/ToastContext";
import { Calendario } from "./pages/Calendario";
import { Habitos } from "./pages/Habitos";
import { Hoje } from "./pages/Hoje";
import { NaoEncontrada } from "./pages/NaoEncontrada";
import { Progresso } from "./pages/Progresso";

// HashRouter (endereços com #) para o GitHub Pages abrir qualquer página
export default function App() {
  return (
    <ToastProvider>
      <HabitosProvider>
        <HashRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Hoje />} />
              <Route path="calendario" element={<Calendario />} />
              <Route path="progresso" element={<Progresso />} />
              <Route path="habitos" element={<Habitos />} />
              <Route path="*" element={<NaoEncontrada />} />
            </Route>
          </Routes>
        </HashRouter>
      </HabitosProvider>
    </ToastProvider>
  );
}
