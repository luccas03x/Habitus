import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { CorHabito, Habito, HabitoNovo, Periodo } from "../../types/habito";
import { DIAS_CURTOS } from "../../utils/datas";
import { PERIODOS } from "../../utils/habitos";
import { ICONES, NOMES_ICONES, type NomeIcone } from "../../utils/icones";
import "./HabitForm.css";

const CORES: { id: CorHabito; nome: string }[] = [
  { id: "azul", nome: "Azul" },
  { id: "laranja", nome: "Laranja" },
  { id: "agua", nome: "Verde-água" },
  { id: "amarelo", nome: "Amarelo" },
  { id: "rosa", nome: "Rosa" },
  { id: "verde", nome: "Verde" },
  { id: "violeta", nome: "Violeta" },
  { id: "vermelho", nome: "Vermelho" },
];

// Segunda primeiro, como no calendário
const ORDEM_DIAS = [1, 2, 3, 4, 5, 6, 0];

type HabitFormProps = {
  habito?: Habito;
  aoSalvar: (dados: HabitoNovo) => void;
  aoCancelar: () => void;
};

export function HabitForm({ habito, aoSalvar, aoCancelar }: Readonly<HabitFormProps>) {
  const [nome, setNome] = useState(habito?.nome ?? "");
  const [descricao, setDescricao] = useState(habito?.descricao ?? "");
  const [icone, setIcone] = useState<NomeIcone>(habito?.icone ?? "brilho");
  const [cor, setCor] = useState<CorHabito>(habito?.cor ?? "agua");
  const [meta, setMeta] = useState(String(habito?.meta ?? 1));
  const [unidade, setUnidade] = useState(habito?.unidade ?? "");
  const [dias, setDias] = useState<number[]>(habito?.dias ?? [0, 1, 2, 3, 4, 5, 6]);
  const [periodo, setPeriodo] = useState<Periodo>(habito?.periodo ?? "qualquer");
  const [erro, setErro] = useState("");

  const metaNumero = Number(meta);

  function alternarDia(dia: number) {
    setDias((atuais) => (atuais.includes(dia) ? atuais.filter((d) => d !== dia) : [...atuais, dia]));
  }

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    if (!nome.trim()) return setErro("Dê um nome para o hábito.");
    if (!Number.isInteger(metaNumero) || metaNumero < 1 || metaNumero > 99) {
      return setErro("A meta precisa ser um número de 1 a 99.");
    }
    if (dias.length === 0) return setErro("Escolha pelo menos um dia da semana.");

    aoSalvar({
      nome: nome.trim(),
      descricao: descricao.trim(),
      icone,
      cor,
      meta: metaNumero,
      unidade: metaNumero > 1 ? unidade.trim() : "",
      dias: [...dias].sort(),
      periodo,
    });
  }

  return (
    <form className="form-habito" onSubmit={enviar} noValidate>
      <div className="campo">
        <label htmlFor="habito-nome">Nome</label>
        <input
          id="habito-nome"
          value={nome}
          maxLength={60}
          placeholder="Ex.: Beber água"
          onChange={(e) => {
            setNome(e.target.value);
            setErro("");
          }}
        />
      </div>

      <div className="campo">
        <label htmlFor="habito-descricao">Descrição <span>(opcional)</span></label>
        <input
          id="habito-descricao"
          value={descricao}
          maxLength={100}
          placeholder="Um lembrete de como ou quando fazer"
          onChange={(e) => setDescricao(e.target.value)}
        />
      </div>

      <fieldset className="campo">
        <legend>Ícone</legend>
        <div className={`form-habito__icones cor--${cor}`}>
          {NOMES_ICONES.map((nomeIcone) => {
            const Icone = ICONES[nomeIcone];
            return (
              <label key={nomeIcone} className="form-habito__icone">
                <input
                  type="radio"
                  name="icone"
                  className="sr-only"
                  checked={icone === nomeIcone}
                  onChange={() => setIcone(nomeIcone)}
                />
                <Icone size={19} aria-hidden="true" />
                <span className="sr-only">{nomeIcone}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="campo">
        <legend>Cor</legend>
        <div className="form-habito__cores">
          {CORES.map((opcao) => (
            <label key={opcao.id} className={`form-habito__cor cor--${opcao.id}`} title={opcao.nome}>
              <input
                type="radio"
                name="cor"
                className="sr-only"
                checked={cor === opcao.id}
                onChange={() => setCor(opcao.id)}
              />
              <Check size={16} strokeWidth={3} aria-hidden="true" />
              <span className="sr-only">{opcao.nome}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-habito__linha">
        <div className="campo">
          <label htmlFor="habito-meta">Meta por dia</label>
          <input
            id="habito-meta"
            type="number"
            inputMode="numeric"
            min={1}
            max={99}
            value={meta}
            onChange={(e) => {
              setMeta(e.target.value);
              setErro("");
            }}
          />
        </div>
        <div className="campo">
          <label htmlFor="habito-unidade">Unidade</label>
          <input
            id="habito-unidade"
            value={metaNumero > 1 ? unidade : ""}
            maxLength={20}
            disabled={!(metaNumero > 1)}
            placeholder={metaNumero > 1 ? "copos, páginas..." : "Só marcar como feito"}
            onChange={(e) => setUnidade(e.target.value)}
          />
        </div>
      </div>

      <fieldset className="campo">
        <legend>Dias da semana</legend>
        <div className="form-habito__dias">
          {ORDEM_DIAS.map((dia) => (
            <button
              key={dia}
              type="button"
              className="form-habito__dia"
              aria-pressed={dias.includes(dia)}
              onClick={() => {
                alternarDia(dia);
                setErro("");
              }}
            >
              {DIAS_CURTOS[dia]}
            </button>
          ))}
        </div>
        <div className="form-habito__atalhos">
          <button type="button" onClick={() => setDias([0, 1, 2, 3, 4, 5, 6])}>Todos os dias</button>
          <button type="button" onClick={() => setDias([1, 2, 3, 4, 5])}>Dias úteis</button>
          <button type="button" onClick={() => setDias([0, 6])}>Fins de semana</button>
        </div>
      </fieldset>

      <fieldset className="campo">
        <legend>Quando</legend>
        <div className="form-habito__periodos">
          {PERIODOS.map((opcao) => (
            <label key={opcao.id} className="form-habito__periodo">
              <input
                type="radio"
                name="periodo"
                className="sr-only"
                checked={periodo === opcao.id}
                onChange={() => setPeriodo(opcao.id)}
              />
              {opcao.nome}
            </label>
          ))}
        </div>
      </fieldset>

      {erro && (
        <p className="form-habito__erro" role="alert">
          {erro}
        </p>
      )}

      <div className="modal__acoes">
        <button className="botao botao--secundario" type="button" onClick={aoCancelar}>
          Cancelar
        </button>
        <button className="botao botao--primario" type="submit">
          {habito ? "Salvar alterações" : "Criar hábito"}
        </button>
      </div>
    </form>
  );
}
