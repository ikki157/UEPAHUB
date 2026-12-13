<script setup>
import { computed, ref, watch } from 'vue'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  FileCheck2,
  FileText,
  Gavel,
  Plus,
  Scale,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const pipelineSteps = [
  { id: 'orgao', label: 'Órgão Eleitoral & Estatuto' },
  { id: 'inscricao', label: 'Inscrição de Chapas' },
  { id: 'analise', label: 'Análise Documental' },
  { id: 'parcial', label: 'Homologação Parcial' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'final', label: 'Homologação Final' },
]

const selectedEleicaoId = ref(store.eleicoes[0]?.id || '')
const activeStep = ref('orgao')
const savedBanner = ref(false)

const selectedEleicao = computed(
  () => store.eleicoes.find((e) => e.id === selectedEleicaoId.value) || store.eleicoes[0]
)

// Etapa 1: Órgão Eleitoral & Estatuto (sem percentuais ou prazos fixos hardcoded)
const orgaoConfig = ref({
  tipoOrgao: 'comissao', // 'comissao' | 'comite'
  membrosOrgao: ['Carla Monteiro (Presidente)', 'Paulo Viana', 'Secretaria Geral'],
  novoMembro: '',
  estatutoLink: '',
  estatutoArquivo: '',
  quorumInput: '',
  prazoInscricao: '',
  prazoVotacao: '',
  prazoRecurso: '',
})

// Etapa 2: Checklist documental dinâmico e chapas inscritas
const checklistDocs = ref([
  'Requerimento de inscrição assinado',
  'Comprovante de vínculo institucional regular',
  'Carta-programa da chapa',
])
const novoDocInput = ref('')

const chapas = ref([
  {
    id: 'ch-1',
    numero: '10',
    nome: 'Chapa InovaSoft',
    lider: 'Lucas Andrade',
    vice: 'Marina Freitas',
    cadastradoPor: 'Comitê Eleitoral',
    docsEntregues: [
      'Requerimento de inscrição assinado',
      'Comprovante de vínculo institucional regular',
      'Carta-programa da chapa',
    ],
    homologacaoParcial: 'deferida', // 'pendente' | 'deferida' | 'indeferida'
  },
  {
    id: 'ch-2',
    numero: '20',
    nome: 'Chapa Renova UEPA',
    lider: 'Thiago Martins',
    vice: 'Bianca Rocha',
    cadastradoPor: 'Comissão Eleitoral',
    docsEntregues: ['Requerimento de inscrição assinado', 'Carta-programa da chapa'],
    homologacaoParcial: 'indeferida',
  },
])

const novaChapa = ref({
  numero: '',
  nome: '',
  lider: '',
  vice: '',
})

// Etapa 5: Fila de Recursos
const recursos = ref([
  {
    id: 'rec-1',
    protocolo: 'REC-2026-014',
    chapa: 'Chapa Renova UEPA',
    motivo: 'Juntada complementar de comprovante de matrícula regularizada.',
    data: '13/12/2026',
    status: 'Em Análise', // 'Em Análise' | 'Deferido' | 'Indeferido'
  },
])

const novoRecurso = ref({
  chapa: 'Chapa Renova UEPA',
  motivo: '',
})

const homologacaoFinalEmitida = ref(false)

watch(
  selectedEleicao,
  (eleicao) => {
    if (!eleicao) return
    const rep = store.representacoes.find((r) => r.nome === eleicao.representacaoNome)
    orgaoConfig.value.tipoOrgao = rep?.temPresidenteEleito ? 'comite' : 'comissao'
    orgaoConfig.value.quorumInput = ''
    orgaoConfig.value.prazoInscricao = ''
    orgaoConfig.value.prazoVotacao = ''
    orgaoConfig.value.prazoRecurso = ''
    homologacaoFinalEmitida.value = eleicao.status === 'Encerrada'
  },
  { immediate: true }
)

const responsavelCadastro = computed(() =>
  orgaoConfig.value.tipoOrgao === 'comite'
    ? 'Presidente Eleito / Comitê Eleitoral'
    : 'Instituição / Comissão Eleitoral'
)

const recursosPendentesCount = computed(
  () => recursos.value.filter((r) => r.status === 'Em Análise').length
)

function handleEstatutoUpload(event) {
  const file = event.target.files?.[0]
  if (file) {
    orgaoConfig.value.estatutoArquivo = file.name
  }
}

function addMembroOrgao() {
  if (!orgaoConfig.value.novoMembro.trim()) return
  orgaoConfig.value.membrosOrgao.push(orgaoConfig.value.novoMembro.trim())
  orgaoConfig.value.novoMembro = ''
}

function removeMembroOrgao(idx) {
  orgaoConfig.value.membrosOrgao.splice(idx, 1)
}

function salvarOrgaoEstatuto() {
  if (!selectedEleicao.value) return
  const parsedQuorum = Number(orgaoConfig.value.quorumInput)
  const payload = {}
  if (orgaoConfig.value.quorumInput !== '' && !Number.isNaN(parsedQuorum) && parsedQuorum > 0) {
    payload.quorumMinimo = parsedQuorum
  }
  const prazosAtualizados = {}
  if (orgaoConfig.value.prazoInscricao.trim()) {
    prazosAtualizados.inscricaoFim = orgaoConfig.value.prazoInscricao.trim()
  }
  if (orgaoConfig.value.prazoVotacao.trim()) {
    prazosAtualizados.votacaoFim = orgaoConfig.value.prazoVotacao.trim()
  }
  if (orgaoConfig.value.prazoRecurso.trim()) {
    prazosAtualizados.recursoFim = orgaoConfig.value.prazoRecurso.trim()
  }
  if (Object.keys(prazosAtualizados).length) {
    payload.prazos = prazosAtualizados
  }
  store.atualizarRegrasEleicao(selectedEleicao.value.id, payload)
  savedBanner.value = true
  setTimeout(() => {
    savedBanner.value = false
  }, 2500)
}

function addDocChecklist() {
  const doc = novoDocInput.value.trim()
  if (!doc || checklistDocs.value.includes(doc)) return
  checklistDocs.value.push(doc)
  novoDocInput.value = ''
}

function removeDocChecklist(doc) {
  checklistDocs.value = checklistDocs.value.filter((d) => d !== doc)
  chapas.value.forEach((c) => {
    c.docsEntregues = c.docsEntregues.filter((d) => d !== doc)
  })
}

function cadastrarChapa() {
  if (!novaChapa.value.nome.trim() || !novaChapa.value.lider.trim()) return
  chapas.value.push({
    id: `ch-${Date.now()}`,
    numero: novaChapa.value.numero.trim() || String((chapas.value.length + 1) * 10),
    nome: novaChapa.value.nome.trim(),
    lider: novaChapa.value.lider.trim(),
    vice: novaChapa.value.vice.trim() || 'A definir',
    cadastradoPor: responsavelCadastro.value,
    docsEntregues: [],
    homologacaoParcial: 'pendente',
  })
  novaChapa.value = { numero: '', nome: '', lider: '', vice: '' }
}

function toggleChapaDoc(chapa, doc) {
  if (chapa.docsEntregues.includes(doc)) {
    chapa.docsEntregues = chapa.docsEntregues.filter((d) => d !== doc)
  } else {
    chapa.docsEntregues.push(doc)
  }
}

function isChapaApta(chapa) {
  return checklistDocs.value.every((doc) => chapa.docsEntregues.includes(doc))
}

function setHomologacaoParcial(chapa, status) {
  chapa.homologacaoParcial = status
}

function registrarRecurso() {
  if (!novoRecurso.value.motivo.trim()) return
  recursos.value.unshift({
    id: `rec-${Date.now()}`,
    protocolo: `REC-2026-0${recursos.value.length + 15}`,
    chapa: novoRecurso.value.chapa,
    motivo: novoRecurso.value.motivo.trim(),
    data: new Date().toLocaleDateString('pt-BR'),
    status: 'Em Análise',
  })
  novoRecurso.value.motivo = ''
}

function decidirRecurso(recurso, status) {
  recurso.status = status
  if (status === 'Deferido') {
    const chapa = chapas.value.find((c) => c.nome === recurso.chapa)
    if (chapa) {
      chapa.homologacaoParcial = 'deferida'
    }
  }
}

function emitirHomologacaoFinal() {
  if (!selectedEleicao.value || recursosPendentesCount.value > 0) return
  homologacaoFinalEmitida.value = true
  store.atualizarStatusEleicao(selectedEleicao.value.id, 'Em Votação')
}
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Eleições</h1>
        <p class="mt-1 text-sm text-muted">
          Pipeline eleitoral completo conforme o estatuto de cada representação.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <label for="eleicao-select" class="text-xs font-semibold text-muted">Pleito ativo:</label>
        <select
          id="eleicao-select"
          v-model="selectedEleicaoId"
          class="rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-[0_8px_30px_rgb(30,34,53,0.04)] focus:border-uepa-blue focus:outline-none"
        >
          <option v-for="el in store.eleicoes" :key="el.id" :value="el.id">
            {{ el.titulo }} ({{ el.tipoRepresentacao }})
          </option>
        </select>
      </div>
    </header>

    <!-- Pipeline Stepper -->
    <nav
      aria-label="Etapas do processo eleitoral"
      class="rounded-3xl bg-surface p-3 shadow-[0_8px_30px_rgb(30,34,53,0.04)]"
    >
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-for="(step, idx) in pipelineSteps"
          :key="step.id"
          type="button"
          @click="activeStep = step.id"
          class="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
          :class="
            activeStep === step.id
              ? 'bg-uepa-blue text-white'
              : 'bg-canvas text-muted hover:bg-uepa-blue-soft hover:text-uepa-blue'
          "
        >
          <span
            class="tabular-nums flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold"
            :class="
              activeStep === step.id
                ? 'bg-white text-uepa-blue'
                : 'bg-surface text-muted'
            "
          >
            {{ idx + 1 }}
          </span>
          <span>{{ step.label }}</span>
        </button>
      </div>
    </nav>

    <!-- Etapa 1: Órgão Eleitoral & Estatuto -->
    <div
      v-if="activeStep === 'orgao'"
      class="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <div class="space-y-5 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-7">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-base font-bold text-ink">Órgão Eleitoral & Estatuto</h2>
            <p class="mt-0.5 text-xs text-muted">
              Configure quem conduz o pleito e os parâmetros do estatuto vigente.
            </p>
          </div>

          <div class="inline-flex rounded-full bg-canvas p-1">
            <button
              type="button"
              @click="orgaoConfig.tipoOrgao = 'comissao'"
              class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
              :class="
                orgaoConfig.tipoOrgao === 'comissao'
                  ? 'bg-uepa-blue text-white'
                  : 'text-muted hover:text-ink'
              "
            >
              Comissão Eleitoral
            </button>
            <button
              type="button"
              @click="orgaoConfig.tipoOrgao = 'comite'"
              class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
              :class="
                orgaoConfig.tipoOrgao === 'comite'
                  ? 'bg-uepa-blue text-white'
                  : 'text-muted hover:text-ink'
              "
            >
              Comitê Eleitoral
            </button>
          </div>
        </div>

        <div
          class="rounded-2xl p-4 text-xs"
          :class="
            orgaoConfig.tipoOrgao === 'comite'
              ? 'bg-uepa-blue-soft text-uepa-blue'
              : 'bg-uepa-red-soft text-uepa-red'
          "
        >
          <p class="font-bold">
            {{
              orgaoConfig.tipoOrgao === 'comite'
                ? 'Comitê Eleitoral (com Presidente Eleito)'
                : 'Comissão Eleitoral (sem Presidente Eleito)'
            }}
          </p>
          <p class="mt-1 opacity-90">
            {{
              orgaoConfig.tipoOrgao === 'comite'
                ? 'Instituído pelo presidente eleito da representação para homologar chapas e organizar o pleito.'
                : 'Designada pela instituição ou colegiado provisório quando não há presidente eleito em exercício.'
            }}
          </p>
        </div>

        <div class="space-y-3">
          <label class="block text-xs font-semibold text-ink">Estatuto / Regimento Eleitoral</label>
          <div class="flex flex-wrap items-center gap-3">
            <label
              class="inline-flex cursor-pointer items-center gap-2 rounded-full bg-canvas px-4 py-2 text-xs font-semibold text-uepa-blue hover:bg-uepa-blue-soft"
            >
              <Upload class="h-4 w-4" aria-hidden="true" />
              <span>{{ orgaoConfig.estatutoArquivo || 'Anexar PDF do Estatuto' }}</span>
              <input type="file" accept=".pdf" class="sr-only" @change="handleEstatutoUpload" />
            </label>
            <input
              v-model="orgaoConfig.estatutoLink"
              type="url"
              placeholder="Ou informe o link oficial do Estatuto"
              class="min-w-[220px] flex-1 rounded-2xl border border-line bg-canvas/50 px-4 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">
              Quórum Mínimo (%)
            </label>
            <input
              v-model="orgaoConfig.quorumInput"
              type="number"
              min="1"
              max="100"
              placeholder="Conforme Estatuto"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">
              Prazo de Inscrição
            </label>
            <input
              v-model="orgaoConfig.prazoInscricao"
              type="text"
              placeholder="Conforme Estatuto / Edital"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">
              Prazo de Votação
            </label>
            <input
              v-model="orgaoConfig.prazoVotacao"
              type="text"
              placeholder="Conforme Estatuto / Edital"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">
              Prazo de Recursos
            </label>
            <input
              v-model="orgaoConfig.prazoRecurso"
              type="text"
              placeholder="Conforme Estatuto / Edital"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span v-if="savedBanner" class="text-xs font-semibold text-uepa-blue">
            Configurações atualizadas para este pleito.
          </span>
          <span v-else class="text-xs text-muted">
            Os campos permanecem editáveis conforme o estatuto da entidade.
          </span>
          <button
            type="button"
            @click="salvarOrgaoEstatuto"
            class="rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
          >
            Salvar Parâmetros
          </button>
        </div>
      </div>

      <div class="space-y-4 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-5">
        <div class="flex items-center gap-2">
          <Users class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
          <h3 class="text-sm font-bold text-ink">Integrantes do Órgão Eleitoral</h3>
        </div>

        <div class="space-y-2">
          <div
            v-for="(membro, idx) in orgaoConfig.membrosOrgao"
            :key="idx"
            class="flex items-center justify-between rounded-2xl bg-canvas/70 px-3.5 py-2.5 text-xs font-medium text-ink"
          >
            <span>{{ membro }}</span>
            <button
              type="button"
              @click="removeMembroOrgao(idx)"
              aria-label="Remover integrante"
              class="text-muted hover:text-uepa-red"
            >
              <X class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <form @submit.prevent="addMembroOrgao" class="flex gap-2 pt-1">
          <input
            v-model="orgaoConfig.novoMembro"
            type="text"
            placeholder="Nome e função no órgão"
            class="flex-1 rounded-2xl border border-line bg-canvas/50 px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
          />
          <button
            type="submit"
            class="rounded-full bg-uepa-blue-soft px-4 py-2 text-xs font-semibold text-uepa-blue hover:bg-uepa-blue hover:text-white"
          >
            Adicionar
          </button>
        </form>
      </div>
    </div>

    <!-- Etapa 2: Inscrição de Chapas -->
    <div
      v-else-if="activeStep === 'inscricao'"
      class="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <div class="space-y-5 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-7">
        <div>
          <h2 class="text-base font-bold text-ink">Inscrição de Chapas</h2>
          <p class="mt-0.5 text-xs text-muted">
            Responsável autorizado pelo registro:
            <strong class="text-uepa-blue">{{ responsavelCadastro }}</strong>.
          </p>
        </div>

        <form @submit.prevent="cadastrarChapa" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Nome da Chapa</label>
            <input
              v-model="novaChapa.nome"
              type="text"
              required
              placeholder="Ex.: Chapa Integração UEPA"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Número da Chapa</label>
            <input
              v-model="novaChapa.numero"
              type="text"
              placeholder="Ex.: 30"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Titular / Liderança</label>
            <input
              v-model="novaChapa.lider"
              type="text"
              required
              placeholder="Nome completo"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Vice-liderança</label>
            <input
              v-model="novaChapa.vice"
              type="text"
              placeholder="Nome completo"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>

          <div class="sm:col-span-2 flex justify-end">
            <button
              type="submit"
              class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              <Plus class="h-4 w-4" aria-hidden="true" />
              Registrar Chapa
            </button>
          </div>
        </form>

        <div class="space-y-2 border-t border-line pt-4">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">
            Chapas Inscritas ({{ chapas.length }})
          </h3>
          <div
            v-for="chapa in chapas"
            :key="chapa.id"
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-canvas/70 px-4 py-3"
          >
            <div>
              <p class="text-sm font-bold text-ink">
                <span class="tabular-nums text-uepa-blue">#{{ chapa.numero }}</span>
                · {{ chapa.nome }}
              </p>
              <p class="text-xs text-muted">
                {{ chapa.lider }} / {{ chapa.vice }} · Por {{ chapa.cadastradoPor }}
              </p>
            </div>
            <span class="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">
              {{ chapa.docsEntregues.length }}/{{ checklistDocs.length }} docs
            </span>
          </div>
        </div>
      </div>

      <!-- Checklist Documental Dinâmico -->
      <div class="space-y-4 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-5">
        <div class="flex items-center gap-2">
          <FileText class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
          <h3 class="text-sm font-bold text-ink">Checklist Documental Dinâmico</h3>
        </div>
        <p class="text-xs text-muted">
          Defina os documentos exigidos pelo estatuto ou edital específico deste pleito.
        </p>

        <div class="space-y-2">
          <div
            v-for="doc in checklistDocs"
            :key="doc"
            class="flex items-center justify-between gap-2 rounded-2xl bg-canvas/70 px-3.5 py-2.5 text-xs text-ink"
          >
            <span>{{ doc }}</span>
            <button
              type="button"
              @click="removeDocChecklist(doc)"
              aria-label="Remover documento"
              class="text-muted hover:text-uepa-red"
            >
              <Trash2 class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <form @submit.prevent="addDocChecklist" class="flex gap-2">
          <input
            v-model="novoDocInput"
            type="text"
            placeholder="Novo documento obrigatório"
            class="flex-1 rounded-2xl border border-line bg-canvas/50 px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
          />
          <button
            type="submit"
            class="rounded-full bg-uepa-blue-soft px-4 py-2 text-xs font-semibold text-uepa-blue hover:bg-uepa-blue hover:text-white"
          >
            Incluir
          </button>
        </form>
      </div>
    </div>

    <!-- Etapa 3: Análise Documental -->
    <div
      v-else-if="activeStep === 'analise'"
      class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-5"
    >
      <div>
        <h2 class="text-base font-bold text-ink">Análise Documental</h2>
        <p class="mt-0.5 text-xs text-muted">
          Conferência dos itens do checklist dinâmico pelo órgão eleitoral.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article
          v-for="chapa in chapas"
          :key="chapa.id"
          class="rounded-3xl border border-line bg-canvas/40 p-5 space-y-4"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-ink">
                <span class="tabular-nums text-uepa-blue">#{{ chapa.numero }}</span>
                {{ chapa.nome }}
              </h3>
              <p class="text-xs text-muted">{{ chapa.lider }} · {{ chapa.vice }}</p>
            </div>
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold"
              :class="
                isChapaApta(chapa)
                  ? 'bg-uepa-blue-soft text-uepa-blue'
                  : 'bg-uepa-red-soft text-uepa-red'
              "
            >
              {{ isChapaApta(chapa) ? 'Documentação Apta' : 'Pendência Documental' }}
            </span>
          </div>

          <div class="space-y-2">
            <label
              v-for="doc in checklistDocs"
              :key="doc"
              class="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-surface px-3.5 py-2 text-xs text-ink"
            >
              <input
                type="checkbox"
                :checked="chapa.docsEntregues.includes(doc)"
                @change="toggleChapaDoc(chapa, doc)"
                class="h-4 w-4 rounded border-line text-uepa-blue focus:ring-uepa-blue"
              />
              <span>{{ doc }}</span>
            </label>
          </div>
        </article>
      </div>
    </div>

    <!-- Etapa 4: Homologação Parcial -->
    <div
      v-else-if="activeStep === 'parcial'"
      class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-5"
    >
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-base font-bold text-ink">Homologação Parcial</h2>
          <p class="mt-0.5 text-xs text-muted">
            Etapa preliminar sujeita a contestações na fila de Recursos antes da Homologação Final.
          </p>
        </div>
        <span class="rounded-full bg-uepa-blue-soft px-3.5 py-1.5 text-xs font-semibold text-uepa-blue">
          Resultado Preliminar · Sujeito a Recurso
        </span>
      </div>

      <div class="space-y-3">
        <div
          v-for="chapa in chapas"
          :key="chapa.id"
          class="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas/70 px-5 py-4"
        >
          <div>
            <p class="text-sm font-bold text-ink">
              #{{ chapa.numero }} · {{ chapa.nome }}
            </p>
            <p class="text-xs text-muted">
              Status parcial:
              <strong
                :class="
                  chapa.homologacaoParcial === 'indeferida' ? 'text-uepa-red' : 'text-uepa-blue'
                "
              >
                {{
                  chapa.homologacaoParcial === 'deferida'
                    ? 'Deferida Parcialmente'
                    : chapa.homologacaoParcial === 'indeferida'
                      ? 'Indeferida Parcialmente'
                      : 'Em Deliberação'
                }}
              </strong>
            </p>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="setHomologacaoParcial(chapa, 'deferida')"
              class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
              :class="
                chapa.homologacaoParcial === 'deferida'
                  ? 'bg-uepa-blue text-white'
                  : 'bg-surface text-muted hover:text-uepa-blue'
              "
            >
              Deferir Parcialmente
            </button>
            <button
              type="button"
              @click="setHomologacaoParcial(chapa, 'indeferida')"
              class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
              :class="
                chapa.homologacaoParcial === 'indeferida'
                  ? 'bg-uepa-red text-white'
                  : 'bg-surface text-muted hover:text-uepa-red'
              "
            >
              Indeferir Parcialmente
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Etapa 5: Recursos -->
    <div
      v-else-if="activeStep === 'recursos'"
      class="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <div class="space-y-4 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-7">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-base font-bold text-ink">Fila de Recursos</h2>
            <p class="mt-0.5 text-xs text-muted">
              Julgamento de pedidos de reconsideração sobre a Homologação Parcial.
            </p>
          </div>
          <span
            class="tabular-nums rounded-full bg-uepa-red-soft px-3 py-1 text-xs font-bold text-uepa-red"
          >
            {{ recursosPendentesCount }} em análise
          </span>
        </div>

        <div class="space-y-3">
          <div
            v-for="rec in recursos"
            :key="rec.id"
            class="rounded-2xl bg-canvas/70 p-4 space-y-3"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="tabular-nums text-xs font-bold text-uepa-blue">
                  {{ rec.protocolo }}
                </span>
                <span class="text-xs font-semibold text-ink">{{ rec.chapa }}</span>
              </div>
              <span
                class="rounded-full px-3 py-0.5 text-[11px] font-semibold"
                :class="
                  rec.status === 'Deferido'
                    ? 'bg-uepa-blue-soft text-uepa-blue'
                    : rec.status === 'Indeferido'
                      ? 'bg-uepa-red-soft text-uepa-red'
                      : 'bg-surface text-muted'
                "
              >
                {{ rec.status }}
              </span>
            </div>

            <p class="text-xs leading-relaxed text-ink">{{ rec.motivo }}</p>

            <div class="flex items-center justify-between pt-1">
              <span class="tabular-nums text-[11px] text-muted">Protocolado em {{ rec.data }}</span>
              <div v-if="rec.status === 'Em Análise'" class="flex items-center gap-2">
                <button
                  type="button"
                  @click="decidirRecurso(rec, 'Deferido')"
                  class="inline-flex items-center gap-1 rounded-full bg-uepa-blue px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-95"
                >
                  <Check class="h-3.5 w-3.5" aria-hidden="true" />
                  Deferir
                </button>
                <button
                  type="button"
                  @click="decidirRecurso(rec, 'Indeferido')"
                  class="inline-flex items-center gap-1 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-uepa-red hover:bg-uepa-red-soft"
                >
                  <X class="h-3.5 w-3.5" aria-hidden="true" />
                  Indeferir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-4 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] lg:col-span-5">
        <div class="flex items-center gap-2">
          <Scale class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
          <h3 class="text-sm font-bold text-ink">Protocolar Novo Recurso</h3>
        </div>

        <form @submit.prevent="registrarRecurso" class="space-y-4">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Chapa Interessada</label>
            <select
              v-model="novoRecurso.chapa"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            >
              <option v-for="ch in chapas" :key="ch.id" :value="ch.nome">
                {{ ch.nome }}
              </option>
            </select>
          </div>
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Fundamentação</label>
            <textarea
              v-model="novoRecurso.motivo"
              rows="4"
              required
              placeholder="Descreva os fatos e documentos anexos conforme o Estatuto..."
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-xs text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>
          <button
            type="submit"
            class="w-full rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
          >
            Enviar para Análise
          </button>
        </form>
      </div>
    </div>

    <!-- Etapa 6: Homologação Final -->
    <div
      v-else
      class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-5"
    >
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-start gap-3">
          <div
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue"
          >
            <FileCheck2 class="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 class="text-base font-bold text-ink">Homologação Final</h2>
            <p class="mt-0.5 text-xs text-muted">
              Consolidação definitiva das chapas aptas à urna após encerramento dos recursos.
            </p>
          </div>
        </div>

        <button
          type="button"
          :disabled="recursosPendentesCount > 0 || homologacaoFinalEmitida"
          @click="emitirHomologacaoFinal"
          class="inline-flex items-center gap-2 rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShieldCheck class="h-4 w-4" aria-hidden="true" />
          {{
            homologacaoFinalEmitida ? 'Homologação Final Emitida' : 'Emitir Homologação Final'
          }}
        </button>
      </div>

      <div
        v-if="recursosPendentesCount > 0"
        class="flex items-center gap-3 rounded-2xl border border-uepa-red bg-uepa-red-soft p-4 text-xs text-uepa-red"
      >
        <AlertCircle class="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>
          Existem <strong>{{ recursosPendentesCount }}</strong> recurso(s) em análise. Conclua o
          julgamento na etapa <strong>Recursos</strong> antes de emitir a Homologação Final.
        </span>
      </div>

      <div
        v-else-if="homologacaoFinalEmitida"
        class="flex items-center gap-3 rounded-2xl bg-uepa-blue-soft p-4 text-xs text-uepa-blue"
      >
        <CheckCircle2 class="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>
          Homologação Final registrada por <strong>{{ responsavelCadastro }}</strong>. Chapas
          deferidas liberadas para a urna.
        </span>
      </div>

      <div class="space-y-2.5">
        <div
          v-for="chapa in chapas"
          :key="chapa.id"
          class="flex items-center justify-between rounded-2xl bg-canvas/70 px-5 py-3.5"
        >
          <div>
            <p class="text-sm font-bold text-ink">#{{ chapa.numero }} · {{ chapa.nome }}</p>
            <p class="text-xs text-muted">{{ chapa.lider }} / {{ chapa.vice }}</p>
          </div>
          <span
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold"
            :class="
              chapa.homologacaoParcial === 'deferida'
                ? 'bg-uepa-blue-soft text-uepa-blue'
                : 'bg-uepa-red-soft text-uepa-red'
            "
          >
            <Gavel class="h-3.5 w-3.5" aria-hidden="true" />
            {{
              chapa.homologacaoParcial === 'deferida' ? 'Apta para Urna' : 'Indeferida'
            }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
