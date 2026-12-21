<h1 align="center">Habitus</h1>
<p align="center"><i>Um acompanhador de hábitos em React e TypeScript, com metas por dia, sequências, calendário e progresso</i></p>

<p align="center">
  <img src="img/banner.png" alt="Telas do Habitus: a página Hoje no computador, com o anel do dia e os hábitos separados por manhã, tarde e noite, e o Calendário no celular" width="100%">
</p>

<p align="center">
  <a href="https://luccas03x.github.io/Habitus/"><b>🔗 Abrir o Habitus no navegador</b></a>
</p>

---

## 📌 Sobre o projeto

O **Habitus** é um app para acompanhar hábitos do dia a dia, feito em **React** com **TypeScript**. É um **projeto pessoal** de **2026**. A ideia veio do **Habit Tracker**, uma página que eu fiz, programei e organizei no **Notion** do jeito que eu queria, com meus hábitos pessoais em que eu marcava, dia após dia, o que eu tinha feito. Mesmo assim, eu ainda achava ele limitado: no Notion eu não tinha a mesma liberdade que tenho quando faço um site. Eu não conseguia escolher a hora do dia em que cada hábito era feito, nem limitar um hábito a alguns dias da semana: todos os dias tinham exatamente os mesmos hábitos. Acrescentar ou excluir um hábito dava muito trabalho, porque eu tinha que criar uma tabela nova, copiar e colar os hábitos e recalcular o progresso do dia, que inclusive dava problema direto. Por isso, quis transformar essa página num app de verdade com uma versão web inclusa, contando com uma interface própria e hábitos comuns que servem para qualquer pessoa.

O app tem:

- **Hoje**, com os hábitos do dia separados em **manhã, tarde, noite e qualquer hora**
- **Anel do dia**: cada hábito é um pedaço do anel, na cor dele, que vai se completando conforme é feito
- **Hábitos de marcar** (arrumar a cama) e **hábitos com meta** (8 copos de água, 10 páginas), com botões de somar e tirar
- **Semana** no topo da página, com um anel pequeno em cada dia, para ver e marcar os dias anteriores
- **Sequências**: quantos dias seguidos cada hábito foi cumprido, e quantos dias seguidos todos foram feitos
- **Calendário** do mês, com a porcentagem de cada dia, ou filtrado por um hábito só
- **Progresso**, com o aproveitamento dos últimos 7 e 30 dias, um mapa das últimas 20 semanas, um gráfico dos últimos 30 dias e uma tabela por hábito, com sequência e recorde
- **Criar, editar, pausar e excluir** hábitos, escolhendo ícone, cor, meta, dias da semana e parte do dia
- **Backup**: baixar e importar os dados num arquivo `.json`, nas **Configurações**
- **Avisos** (toasts) quando algo é criado, salvo ou excluído, e quando o dia fica completo
- **Modo claro e modo escuro**. Na primeira visita, o app segue o tema do sistema
- **Layout responsivo**, com menu lateral que abre por um botão no celular

> 💡 Na primeira visita, o app já vem com **dez hábitos de exemplo** (beber água, escovar os dentes, arrumar a cama, ler, meditar...) e 16 semanas de histórico inventado, para dar para ver o calendário e o progresso funcionando. Dá para apagar o histórico ou começar do zero em **Configurações**.

## 💾 Onde os dados ficam salvos

Os hábitos e as marcações ficam no `localStorage` do navegador. O app funciona sem conta e sem internet, mas os dados ficam só no navegador em que foram criados. Para não perder nada ou para levar para outro aparelho, é só usar **Configurações → Baixar backup** e depois **Importar backup** no outro navegador.

| Dado | Como é guardado |
|---|---|
| **Hábitos** | Nome, descrição, ícone, cor, meta por dia, unidade, dias da semana, parte do dia e se está pausado |
| **Registros** | Para cada dia (`AAAA-MM-DD`), quanto de cada hábito foi feito |
| **Tema** | `claro` ou `escuro` |

## 🛠️ Tecnologias

- React 19 e TypeScript
- Vite (ambiente de desenvolvimento e build)
- React Router (navegação entre as páginas)
- Context API (estado compartilhado)
- Lucide React (ícones)
- Fontsource (fontes Bricolage Grotesque e Figtree, sem depender do Google Fonts)
- CSS puro, com variáveis CSS
- `localStorage` (armazenamento)
- ESLint
- GitHub Pages para publicar

## 📁 Estrutura

```
Habitus/
├── src/
│   ├── components/
│   │   ├── Layout/          # junta o menu, a barra do celular, a página e os modais
│   │   ├── Sidebar/         # menu lateral
│   │   ├── AnelDoDia/       # o anel com um pedaço para cada hábito
│   │   ├── SemanaDias/      # a semana no topo da página Hoje
│   │   ├── HabitoDoDia/     # um hábito na página Hoje (marcar ou contar)
│   │   ├── HabitForm/       # formulário de criar e editar
│   │   ├── HabitModal/      # modal com o formulário
│   │   ├── IconeHabito/     # ícone colorido de cada hábito
│   │   ├── SettingsModal/   # backup e recomeçar
│   │   ├── ConfirmModal/    # confirmação antes de excluir ou apagar
│   │   ├── Modal/           # base dos modais (Esc, clicar fora, foco)
│   │   ├── EmptyState/      # tela de "nada por aqui"
│   │   ├── Toast/           # avisos
│   │   ├── ThemeSwitch/     # botão do modo escuro
│   │   └── Logo/
│   ├── pages/               # Hoje, Calendário, Progresso, Hábitos e 404
│   ├── contexts/            # estado dos hábitos e dos avisos
│   ├── hooks/               # tema claro e escuro
│   ├── services/            # salvar, carregar e conferir os dados
│   ├── data/                # hábitos e histórico de exemplo
│   ├── utils/               # datas, sequências, porcentagens e ícones
│   ├── types/               # tipos Habito e Registros
│   └── styles/              # variáveis e estilos globais
├── public/                  # favicon
├── docs/                    # versão publicada no GitHub Pages (gerada pelo build)
├── img/                     # imagens do README
└── package.json
```

## ▶️ Como executar

### No navegador

É só abrir o [link do app](https://luccas03x.github.io/Habitus/). Os hábitos ficam salvos no seu navegador.

### No computador

Você vai precisar do [Node.js](https://nodejs.org/) 22 ou superior (ou o 20.19+).

1. Clone o repositório e entre na pasta:
   ```bash
   git clone https://github.com/luccas03x/Habitus.git
   cd Habitus
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode o projeto:
   ```bash
   npm run dev
   ```
   Depois, é só acessar o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Para conferir o código com o ESLint, use `npm run lint`. Para gerar de novo a pasta `docs/` do GitHub Pages, use `npm run build:pages`.

O app usa endereços com `#` (como `/#/calendario`), porque o GitHub Pages não sabe abrir direto uma página de um app React. Assim, dá para recarregar qualquer página sem cair num erro 404.

## 🤖 Uso de IA no desenvolvimento

O Habitus foi feito com a ajuda do Claude. Ele me ajudou a:

- transformar a minha página de Habit Tracker do Notion num app em React e TypeScript, seguindo a mesma organização do [TaskFlow](https://github.com/luccas03x/TaskFlow);
- fazer o anel do dia e as sequências dos dias;
- como importar o backup para o site;

Da minha parte, a ideia e a lista do que o app deveria ter vieram do Habit Tracker que eu já usava no Notion. Escolhi o nome, decidi trocar os meus hábitos pessoais por hábitos comuns do dia a dia de uma pessoa normal, testei o app no computador e no celular (nos modos claro e escuro) e publiquei o projeto no GitHub Pages. Fiz também o calendário, a página de progresso e o download do backup em `.json`.
