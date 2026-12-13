<script setup>
import { computed, ref } from 'vue'
import {
  AlertTriangle,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Monitor,
  ShieldCheck,
  UserCheck,
  Vote,
} from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const activeTab = ref('cabine') // 'cabine' | 'apuracao'
const votingMode = ref('online') // 'online' | 'presencial'
const selectedEleicaoId = ref(store.eleicoes[0]?.id || '')

const selectedEleicao = computed(
  () => store.eleicoes.find((e) => e.id === selectedEleicaoId.value) || store.eleicoes[0]
)

// Estado da cabine de votação
const opcoesCedula = ref([
  {
    id: 'op-1',
    numero: '10',
    titulo: 'Chapa InovaSoft',
    subtitulo: 'Lucas Andrade & Marina Freitas',
    votosOnline: 382,
    votosPresencial: 118,
  },
  {
    id: 'op-2',
    numero: '20',
    titulo: 'Chapa Renova UEPA',
    subtitulo: 'Thiago Martins & Bianca Rocha',
    votosOnline: 244,
    votosPresencial: 96,
  },
])
const votosBranco = ref({ online: 14, presencial: 6 })
const votosNulo = ref({ online: 8, presencial: 4 })

const selectedOptionId = ref(null)
const onlineVoted = ref(false)
const comprovanteHash = ref('')
const mesarioMatricula = ref('')
const urnaLiberada = ref(false)
const urnaErro = ref('')
const matriculasVotaram = ref(['202304512'])

// Tab 2: Apuração e Resultados
const apuracaoStages = ['Resultado Preliminar', 'Contestações', 'Resultado Definitivo']
const apuracaoStatus = ref('Resultado Preliminar')
const quorumExigidoInput = ref('')

const fiscaisChapas = ref([
  { id: 'f-1', nome: 'Diego Barbosa', representacao: 'Fiscal · Chapa InovaSoft', assinado: false, hora: '' },
  { id: 'f-2', nome: 'Ana Paula Reis', representacao: 'Fiscal · Chapa Renova UEPA', assinado: false, hora: '' },
  { id: 'f-3', nome: 'Carla Monteiro', representacao: 'Órgão Eleitoral UEPA', assinado: true, hora: '14:15' },
])

const contestacoes = ref([
  {
    id: 'ct-1',
    autor: 'Fiscal · Chapa Renova UEPA',
    descricao: 'Conferência de totalização da seção presencial Campus I.',
    status: 'Em Análise',
  },
])
const novaContestacao = ref('')

const totalVotos = computed(() => {
  const chapasSum = opcoesCedula.value.reduce(
    (acc, op) => acc + op.votosOnline + op.votosPresencial,
    0
  )
  return (
    chapasSum +
    votosBranco.value.online +
    votosBranco.value.presencial +
    votosNulo.value.online +
    votosNulo.value.presencial
  )
})

const totalOnline = computed(
  () =>
    opcoesCedula.value.reduce((acc, op) => acc + op.votosOnline, 0) +
    votosBranco.value.online +
    votosNulo.value.online
)

const totalPresencial = computed(
  () =>
    opcoesCedula.value.reduce((acc, op) => acc + op.votosPresencial, 0) +
    votosBranco.value.presencial +
    votosNulo.value.presencial
)

const eleitoresAptos = computed(() => selectedEleicao.value?.eleitoresAptos || 890)
const percentualComparecimento = computed(() =>
  Math.min(100, Math.round((totalVotos.value / eleitoresAptos.value) * 1000) / 10)
)

const quorumStatus = computed(() => {
  if (quorumExigidoInput.value === '') return 'nao_informado'
  const exigido = Number(quorumExigidoInput.value)
  if (Number.isNaN(exigido) || exigido <= 0) return 'nao_informado'
  return percentualComparecimento.value >= exigido ? 'atingido' : 'nao_atingido'
})

function liberarUrnaPresencial() {
  urnaErro.value = ''
  const mat = mesarioMatricula.value.trim()
  if (!mat) {
    urnaErro.value = 'Informe a matrícula do eleitor para liberar a urna.'
    return
  }
  if (matriculasVotaram.value.includes(mat)) {
    urnaErro.value = 'Bloqueio antifraude: esta matrícula já registrou voto neste pleito.'
    return
  }
  urnaLiberada.value = true
  selectedOptionId.value = null
  comprovanteHash.value = ''
}

function confirmarVoto() {
  if (!selectedOptionId.value) return
  if (votingMode.value === 'online' && onlineVoted.value) return
  if (votingMode.value === 'presencial' && !urnaLiberada.value) return

  const key = votingMode.value === 'online' ? 'votosOnline' : 'votosPresencial'
  const channel = votingMode.value === 'online' ? 'online' : 'presencial'

  if (selectedOptionId.value === 'branco') {
    votosBranco.value[channel] += 1
  } else if (selectedOptionId.value === 'nulo') {
    votosNulo.value[channel] += 1
  } else {
    const chapa = opcoesCedula.value.find((o) => o.id === selectedOptionId.value)
    if (chapa) chapa[key] += 1
  }

  comprovanteHash.value = `UEPA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

  if (votingMode.value === 'online') {
    onlineVoted.value = true
  } else {
    matriculasVotaram.value.push(mesarioMatricula.value.trim())
    urnaLiberada.value = false
    mesarioMatricula.value = ''
  }
}

function proximoEleitorPresencial() {
  comprovanteHash.value = ''
  selectedOptionId.value = null
}

function toggleAssinaturaFiscal(fiscal) {
  fiscal.assinado = !fiscal.assinado
  fiscal.hora = fiscal.assinado
    ? new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    : ''
}

function adicionarContestacao() {
  if (!novaContestacao.value.trim()) return
  contestacoes.value.unshift({
    id: `ct-${Date.now()}`,
    autor: 'Fiscalização Registrada',
    descricao: novaContestacao.value.trim(),
    status: 'Em Análise',
  })
  novaContestacao.value = ''
  apuracaoStatus.value = 'Contestações'
}

function resolverContestacao(item) {
  item.status = 'Analisada'
}

function avancarStatusApuracao() {
  const idx = apuracaoStages.indexOf(apuracaoStatus.value)
  if (idx < apuracaoStages.length - 1) {
    apuracaoStatus.value = apuracaoStages[idx + 1]
  }
}

const formatNumber = (val) => new Intl.NumberFormat('pt-BR').format(val)
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Votação</h1>
        <p class="mt-1 text-sm text-muted">
          Urna híbrida (Online e Presencial) e apuração auditável com fiscais de chapa.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <select
          v-model="selectedEleicaoId"
          aria-label="Selecionar eleição"
          class="rounded-full border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-[0_8px_30px_rgb(30,34,53,0.04)] focus:border-uepa-blue focus:outline-none"
        >
          <option v-for="el in store.eleicoes" :key="el.id" :value="el.id">
            {{ el.titulo }}
          </option>
        </select>

        <div class="inline-flex rounded-full bg-surface p-1 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
          <button
            type="button"
            @click="activeTab = 'cabine'"
            class="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
            :class="
              activeTab === 'cabine'
                ? 'bg-uepa-blue text-white'
                : 'text-muted hover:text-ink'
            "
          >
            <Vote class="h-3.5 w-3.5" aria-hidden="true" />
            Cabine de Votação
          </button>
          <button
            type="button"
            @click="activeTab = 'apuracao'"
            class="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
            :class="
              activeTab === 'apuracao'
                ? 'bg-uepa-blue text-white'
                : 'text-muted hover:text-ink'
            "
          >
            <BarChart3 class="h-3.5 w-3.5" aria-hidden="true" />
            Apuração e Resultados
          </button>
        </div>
      </div>
    </header>

    <!-- Tab 1: Cabine de Votação -->
    <div v-if="activeTab === 'cabine'" class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-surface p-5 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-muted">
            Modalidade de Operação
          </p>
          <p class="mt-0.5 text-sm font-bold text-ink">
            {{
              votingMode === 'online'
                ? 'Sessão autenticada do eleitor'
                : 'Terminal assistido por Mesário e Fiscal'
            }}
          </p>
        </div>

        <div class="inline-flex flex-wrap rounded-full bg-canvas p-1">
          <button
            type="button"
            @click="votingMode = 'online'; comprovanteHash = ''"
            class="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
            :class="
              votingMode === 'online'
                ? 'bg-uepa-blue text-white'
                : 'text-muted hover:text-ink'
            "
          >
            <Monitor class="h-3.5 w-3.5" aria-hidden="true" />
            Modo Online (Eleitor)
          </button>
          <button
            type="button"
            @click="votingMode = 'presencial'; comprovanteHash = ''"
            class="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
            :class="
              votingMode === 'presencial'
                ? 'bg-uepa-blue text-white'
                : 'text-muted hover:text-ink'
            "
          >
            <UserCheck class="h-3.5 w-3.5" aria-hidden="true" />
            Modo Urna Presencial (Mesário/Fiscal)
          </button>
        </div>
      </div>

      <!-- Check-in Mesário no Modo Presencial -->
      <div
        v-if="votingMode === 'presencial'"
        class="rounded-3xl bg-surface p-5 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-3"
      >
        <div class="flex flex-wrap items-center gap-3">
          <input
            v-model="mesarioMatricula"
            type="text"
            placeholder="Matrícula do eleitor presencial (ex.: 202601428)"
            class="tabular-nums min-w-[260px] flex-1 rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
          />
          <button
            type="button"
            @click="liberarUrnaPresencial"
            class="rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
          >
            Liberar Urna
          </button>
        </div>
        <p v-if="urnaErro" class="text-xs font-semibold text-uepa-red">{{ urnaErro }}</p>
        <p v-else-if="urnaLiberada" class="text-xs font-semibold text-uepa-blue">
          Urna liberada para a matrícula {{ mesarioMatricula }}. Aguardando confirmação do eleitor.
        </p>
      </div>

      <!-- Aviso de Elegibilidade, Sigilo e Prevenção de Duplicidade -->
      <div class="flex flex-wrap items-center gap-4 rounded-3xl bg-uepa-blue-soft/80 px-6 py-4 text-xs text-uepa-blue">
        <div class="flex items-center gap-2 font-semibold">
          <ShieldCheck class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Elegibilidade verificada na base institucional</span>
        </div>
        <div class="flex items-center gap-2 font-semibold">
          <Lock class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Voto secreto e desvinculado da matrícula</span>
        </div>
        <div class="flex items-center gap-2 font-semibold">
          <CheckCircle2 class="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Bloqueio automático contra voto duplicado</span>
        </div>
      </div>

      <!-- Cédula de Votação -->
      <div class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
        <div
          v-if="comprovanteHash || (votingMode === 'online' && onlineVoted)"
          class="flex flex-col items-center justify-center py-8 text-center space-y-4"
        >
          <div class="flex h-14 w-14 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue">
            <CheckCircle2 class="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <h2 class="text-lg font-bold text-ink">Voto registrado com sucesso</h2>
            <p class="mt-1 text-xs text-muted">
              Comprovante anônimo de depósito na urna:
              <strong class="tabular-nums text-uepa-blue">{{ comprovanteHash || 'UEPA-REGISTRADO' }}</strong>
            </p>
          </div>
          <button
            v-if="votingMode === 'presencial'"
            type="button"
            @click="proximoEleitorPresencial"
            class="rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
          >
            Preparar Próximo Eleitor
          </button>
        </div>

        <div v-else class="space-y-5">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-base font-bold text-ink">Cédula Eleitoral</h2>
              <p class="text-xs text-muted">{{ selectedEleicao?.titulo }}</p>
            </div>
            <span class="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-muted">
              Selecione 1 opção
            </span>
          </div>

          <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
            <button
              v-for="op in opcoesCedula"
              :key="op.id"
              type="button"
              @click="selectedOptionId = op.id"
              class="flex items-center justify-between rounded-3xl border p-5 text-left transition-all"
              :class="
                selectedOptionId === op.id
                  ? 'border-uepa-blue bg-uepa-blue-soft/40 ring-2 ring-uepa-blue'
                  : 'border-line bg-surface hover:border-uepa-blue/40'
              "
            >
              <div class="space-y-1">
                <span
                  class="tabular-nums inline-flex rounded-full px-3 py-0.5 text-xs font-bold"
                  :class="
                    selectedOptionId === op.id
                      ? 'bg-uepa-blue text-white'
                      : 'bg-canvas text-ink'
                  "
                >
                  Nº {{ op.numero }}
                </span>
                <p class="text-sm font-bold text-ink">{{ op.titulo }}</p>
                <p class="text-xs text-muted">{{ op.subtitulo }}</p>
              </div>
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full border"
                :class="
                  selectedOptionId === op.id
                    ? 'border-uepa-blue bg-uepa-blue text-white'
                    : 'border-line'
                "
              >
                <Check v-if="selectedOptionId === op.id" class="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              @click="selectedOptionId = 'branco'"
              class="flex items-center justify-between rounded-3xl border p-5 text-left transition-all"
              :class="
                selectedOptionId === 'branco'
                  ? 'border-uepa-blue bg-uepa-blue-soft/40 ring-2 ring-uepa-blue'
                  : 'border-line bg-surface hover:border-uepa-blue/40'
              "
            >
              <div>
                <p class="text-sm font-bold text-ink">Voto em Branco</p>
                <p class="text-xs text-muted">Registrar voto válido em branco</p>
              </div>
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full border"
                :class="
                  selectedOptionId === 'branco'
                    ? 'border-uepa-blue bg-uepa-blue text-white'
                    : 'border-line'
                "
              >
                <Check v-if="selectedOptionId === 'branco'" class="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              @click="selectedOptionId = 'nulo'"
              class="flex items-center justify-between rounded-3xl border p-5 text-left transition-all"
              :class="
                selectedOptionId === 'nulo'
                  ? 'border-uepa-blue bg-uepa-blue-soft/40 ring-2 ring-uepa-blue'
                  : 'border-line bg-surface hover:border-uepa-blue/40'
              "
            >
              <div>
                <p class="text-sm font-bold text-ink">Voto Nulo</p>
                <p class="text-xs text-muted">Anular voto nesta escolha</p>
              </div>
              <span
                class="flex h-6 w-6 items-center justify-center rounded-full border"
                :class="
                  selectedOptionId === 'nulo'
                    ? 'border-uepa-blue bg-uepa-blue text-white'
                    : 'border-line'
                "
              >
                <Check v-if="selectedOptionId === 'nulo'" class="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p class="text-xs text-muted">
              {{
                votingMode === 'presencial' && !urnaLiberada
                  ? 'Libere a urna com a matrícula do eleitor antes de confirmar.'
                  : 'Revise sua seleção antes de confirmar o voto.'
              }}
            </p>
            <button
              type="button"
              :disabled="!selectedOptionId || (votingMode === 'presencial' && !urnaLiberada)"
              @click="confirmarVoto"
              class="rounded-full bg-uepa-red px-6 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Confirmar Voto
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Apuração e Resultados -->
    <div v-else class="space-y-6">
      <!-- Controles Sequenciais de Status -->
      <div class="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-surface p-5 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="(stage, idx) in apuracaoStages"
            :key="stage"
            type="button"
            @click="apuracaoStatus = stage"
            class="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
            :class="
              apuracaoStatus === stage
                ? stage === 'Contestações'
                  ? 'bg-uepa-red text-white'
                  : 'bg-uepa-blue text-white'
                : 'bg-canvas text-muted hover:text-ink'
            "
          >
            <span class="tabular-nums">{{ idx + 1 }}.</span>
            <span>{{ stage }}</span>
          </button>
        </div>

        <button
          v-if="apuracaoStatus !== 'Resultado Definitivo'"
          type="button"
          @click="avancarStatusApuracao"
          class="rounded-full bg-uepa-blue px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
        >
          Avançar Etapa
        </button>
      </div>

      <div class="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <!-- Totalização e Auditoria -->
        <div class="space-y-5 rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] xl:col-span-7">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base font-bold text-ink">Totalização & Auditoria</h2>
              <p class="text-xs text-muted">
                Total apurado:
                <strong class="tabular-nums text-ink">{{ formatNumber(totalVotos) }}</strong> votos
                (Online: <span class="tabular-nums">{{ formatNumber(totalOnline) }}</span> ·
                Presencial: <span class="tabular-nums">{{ formatNumber(totalPresencial) }}</span>)
              </p>
            </div>
            <span class="rounded-full bg-uepa-blue-soft px-3 py-1 text-xs font-semibold text-uepa-blue">
              {{ apuracaoStatus }}
            </span>
          </div>

          <div class="space-y-4">
            <div v-for="op in opcoesCedula" :key="op.id" class="space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-ink">#{{ op.numero }} · {{ op.titulo }}</span>
                <span class="tabular-nums font-semibold text-uepa-blue">
                  {{ formatNumber(op.votosOnline + op.votosPresencial) }} votos ({{
                    Math.round(((op.votosOnline + op.votosPresencial) / Math.max(1, totalVotos)) * 1000) / 10
                  }}%)
                </span>
              </div>
              <div class="h-3 overflow-hidden rounded-full bg-canvas">
                <div
                  class="h-full rounded-full bg-uepa-blue transition-all"
                  :style="{
                    width: `${((op.votosOnline + op.votosPresencial) / Math.max(1, totalVotos)) * 100}%`,
                  }"
                />
              </div>
              <p class="tabular-nums text-[11px] text-muted">
                Online: {{ formatNumber(op.votosOnline) }} · Presencial:
                {{ formatNumber(op.votosPresencial) }}
              </p>
            </div>

            <div class="grid grid-cols-2 gap-3 pt-2">
              <div class="rounded-2xl bg-canvas/70 px-4 py-3 text-xs">
                <span class="text-muted">Brancos:</span>
                <strong class="tabular-nums ml-1 text-ink">
                  {{ formatNumber(votosBranco.online + votosBranco.presencial) }}
                </strong>
              </div>
              <div class="rounded-2xl bg-canvas/70 px-4 py-3 text-xs">
                <span class="text-muted">Nulos:</span>
                <strong class="tabular-nums ml-1 text-ink">
                  {{ formatNumber(votosNulo.online + votosNulo.presencial) }}
                </strong>
              </div>
            </div>
          </div>

          <!-- Verificação de Quórum Configurável -->
          <div class="rounded-2xl bg-canvas/70 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-xs font-bold text-ink">Verificação de Quórum</p>
                <p class="tabular-nums text-[11px] text-muted">
                  Comparecimento atual: {{ percentualComparecimento }}% ({{ formatNumber(totalVotos) }}
                  / {{ formatNumber(eleitoresAptos) }} aptos)
                </p>
              </div>
              <input
                v-model="quorumExigidoInput"
                type="number"
                min="1"
                max="100"
                placeholder="Conforme Estatuto (%)"
                class="tabular-nums w-48 rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>

            <div
              v-if="quorumStatus === 'atingido'"
              class="flex items-center gap-2 rounded-xl bg-uepa-blue-soft px-3 py-2 text-xs font-semibold text-uepa-blue"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0" />
              <span>Quórum atingido ({{ percentualComparecimento }}% ≥ {{ quorumExigidoInput }}%).</span>
            </div>
            <div
              v-else-if="quorumStatus === 'nao_atingido'"
              class="flex items-center gap-2 rounded-xl bg-uepa-red-soft px-3 py-2 text-xs font-semibold text-uepa-red"
            >
              <AlertTriangle class="h-4 w-4 shrink-0" />
              <span>Quórum não atingido ({{ percentualComparecimento }}% &lt; {{ quorumExigidoInput }}%).</span>
            </div>
            <p v-else class="text-[11px] text-muted">
              Informe o percentual exigido pelo estatuto para validar o quórum automaticamente.
            </p>
          </div>
        </div>

        <!-- Fiscais das Chapas & Contestações -->
        <div class="space-y-6 xl:col-span-5">
          <div class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-4">
            <div class="flex items-center gap-2">
              <ClipboardCheck class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
              <h3 class="text-sm font-bold text-ink">Fiscais das Chapas · Assinatura de Ata</h3>
            </div>

            <div class="space-y-2.5">
              <div
                v-for="fiscal in fiscaisChapas"
                :key="fiscal.id"
                class="flex items-center justify-between gap-3 rounded-2xl bg-canvas/70 px-4 py-3"
              >
                <div class="min-w-0">
                  <p class="truncate text-xs font-bold text-ink">{{ fiscal.nome }}</p>
                  <p class="truncate text-[11px] text-muted">{{ fiscal.representacao }}</p>
                </div>
                <button
                  type="button"
                  @click="toggleAssinaturaFiscal(fiscal)"
                  class="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
                  :class="
                    fiscal.assinado
                      ? 'bg-uepa-blue-soft text-uepa-blue'
                      : 'bg-uepa-blue text-white hover:opacity-95'
                  "
                >
                  {{ fiscal.assinado ? `Assinado · ${fiscal.hora}` : 'Assinar Ata' }}
                </button>
              </div>
            </div>
          </div>

          <div class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-4">
            <h3 class="text-sm font-bold text-ink">Contestações Pós-Apuração</h3>

            <div class="space-y-2.5">
              <div
                v-for="item in contestacoes"
                :key="item.id"
                class="rounded-2xl bg-canvas/70 p-3.5 space-y-2"
              >
                <div class="flex items-center justify-between">
                  <span class="text-xs font-bold text-ink">{{ item.autor }}</span>
                  <span
                    class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    :class="
                      item.status === 'Analisada'
                        ? 'bg-uepa-blue-soft text-uepa-blue'
                        : 'bg-uepa-red-soft text-uepa-red'
                    "
                  >
                    {{ item.status }}
                  </span>
                </div>
                <p class="text-xs text-muted">{{ item.descricao }}</p>
                <button
                  v-if="item.status !== 'Analisada'"
                  type="button"
                  @click="resolverContestacao(item)"
                  class="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-uepa-blue hover:bg-uepa-blue-soft"
                >
                  Marcar como Analisada
                </button>
              </div>
            </div>

            <form @submit.prevent="adicionarContestacao" class="flex gap-2">
              <input
                v-model="novaContestacao"
                type="text"
                placeholder="Registrar contestação de totalização"
                class="flex-1 rounded-2xl border border-line bg-canvas/50 px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
              />
              <button
                type="submit"
                class="rounded-full bg-uepa-red px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
              >
                Contestar
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
