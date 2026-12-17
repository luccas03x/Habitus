import { useHabitos } from "../../contexts/habitosContexto";
import { useToast } from "../../contexts/toastContexto";
import type { Habito } from "../../types/habito";
import { HabitForm } from "../HabitForm/HabitForm";
import { Modal } from "../Modal/Modal";

type HabitModalProps = {
  habito?: Habito;
  aoFechar: () => void;
};

export function HabitModal({ habito, aoFechar }: Readonly<HabitModalProps>) {
  const { criarHabito, editarHabito } = useHabitos();
  const { mostrarToast } = useToast();

  return (
    <Modal titulo={habito ? "Editar hábito" : "Novo hábito"} aoFechar={aoFechar}>
      <HabitForm
        habito={habito}
        aoCancelar={aoFechar}
        aoSalvar={(dados) => {
          if (habito) {
            editarHabito(habito.id, dados);
            mostrarToast("Alterações salvas.");
          } else {
            criarHabito(dados);
            mostrarToast(`Hábito "${dados.nome}" criado.`);
          }
          aoFechar();
        }}
      />
    </Modal>
  );
}
