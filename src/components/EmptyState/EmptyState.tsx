import type { ReactNode } from "react";
import "./EmptyState.css";

type EmptyStateProps = {
  titulo: string;
  texto: string;
  children?: ReactNode;
};

export function EmptyState({ titulo, texto, children }: Readonly<EmptyStateProps>) {
  return (
    <div className="vazio cartao">
      <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="24" fill="none" stroke="var(--color-border-strong)" strokeWidth="7" strokeDasharray="22 3.13" />
      </svg>
      <h2>{titulo}</h2>
      <p>{texto}</p>
      {children}
    </div>
  );
}
