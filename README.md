# UEPAHUB

Portal institucional em modo claro para gestão de representações estudantis, processos eleitorais, votação híbrida (online e presencial), calendário, atas e usuários da **Universidade do Estado do Pará (UEPA)** e unidades escolares vinculadas.

---

## Tecnologias Utilizadas

- **Vue 3** (`<script setup>`)
- **Vite**
- **Vue Router**
- **Pinia**
- **Tailwind CSS**
- **Chart.js** + **vue-chartjs**
- **Lucide Vue Next**
- **GSAP**

---

## Pré-requisitos

Antes de começar, certifique-se de ter instalado na sua máquina:

- [Node.js](https://nodejs.org/) **versão 18 ou superior**
- **npm** (já incluso na instalação do Node.js)

Para verificar as versões instaladas:

```bash
node -v
npm -v
```

---

## Como Rodar o Projeto Localmente

1. **Clone o repositório** e entre na pasta do projeto:

```bash
git clone <url-do-repositorio>
cd EUPAHUB
```

2. **Instale as dependências**:

```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**:

```bash
npm run dev
```

4. **Acesse no navegador**:

Abra o endereço exibido no terminal (por padrão `http://localhost:5173`).

---

## Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local com recarregamento automático (HMR). |
| `npm run build` | Gera a versão otimizada para produção na pasta `dist/`. |
| `npm run preview` | Sobe um servidor local para testar o build gerado em `dist/`. |

---

## Rotas e Módulos Principais

- `/` — **Painel Geral**: resumo rápido, estatísticas de votação (Presencial vs. Online), aprovações pendentes e tabela de eleições.
- `/representacoes` — **Representações**: gestão de CA, DA, Atlética, Grêmio, Turmas e Clubes, com estruturação dinâmica de cargos e presidência.
- `/eleicoes` — **Eleições**: pipeline completo (Órgão Eleitoral & Estatuto, Inscrição de Chapas, Análise Documental, Homologação Parcial, Recursos e Homologação Final).
- `/votacao` — **Votação**: cabine híbrida (Modo Online e Modo Urna Presencial), apuração, verificação configurável de quórum e assinatura de fiscais.
- `/calendario` — **Calendário**: visão mensal e em lista com filtros por categoria e cadastro de eventos vinculados.
- `/atas` — **Atas**: lavratura automática a partir de eleições, checklist de assinaturas digitais, encaminhamento institucional e impressão/PDF (`window.print()`).
- `/usuarios` — **Usuários**: aprovação de autocadastros, atribuição contextual de papéis e alerta de conflito de interesse.
- `/configuracoes` — **Configurações**: seleção de campus/unidade UEPA, alternância entre `Universidade` e `Colégio` e preferências de notificações.

---

## Estrutura de Pastas

```text
src/
├── assets/          # Estilos globais e tokens Tailwind CSS
├── components/      # Layout (AppSidebar, AppLayout) e componentes do painel
├── router/          # Definição das rotas do Vue Router
├── stores/          # Store Pinia (uepahub.js) com estado e ações da aplicação
├── views/           # Páginas principais de cada módulo
├── App.vue
└── main.js
```
