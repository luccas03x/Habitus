import { Link } from "react-router-dom";
import { EmptyState } from "../components/EmptyState/EmptyState";

export function NaoEncontrada() {
  return (
    <div className="pagina">
      <EmptyState titulo="Página não encontrada" texto="Esse endereço não existe no Habitus.">
        <Link className="botao botao--primario" to="/">
          Ir para Hoje
        </Link>
      </EmptyState>
    </div>
  );
}
