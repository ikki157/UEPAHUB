<script setup>
import { computed, ref } from 'vue'
import { Check, CheckCircle2, FileText, Plus, Printer, Send, ShieldCheck } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const atas = ref([
  {
    id: 'ata-1',
    codigo: 'ATA-2026-019',
    eleicaoId: 'el-1',
    titulo: 'Ata de Apuração · CA Engenharia de Software 2027',
    data: '13/12/2026',
    status: 'Aguardando Assinaturas', // 'Rascunho' | 'Aguardando Assinaturas' | 'Encaminhada'
    resumo:
      'Aos treze dias do mês de dezembro de 2026, encerrou-se a coleta híbrida de votos (modalidade online e urna presencial) sob supervisão do órgão eleitoral e fiscais credenciados.',
    votosChapas: [
      { chapa: 'Chapa InovaSoft', votos: 500 },
      { chapa: 'Chapa Renova UEPA', votos: 340 },
    ],
    eleitoresAptos: 890,
    quorumMinimo: 50,
    vencedora: 'Chapa InovaSoft',
    assinaturas: [
      { nome: 'Carla Monteiro', papel: 'Comissão / Comitê Eleitoral', assinado: true, hora: '14:10' },
      { nome: 'Diego Barbosa', papel: 'Fiscal · Chapa InovaSoft', assinado: false, hora: '' },
      { nome: 'Ana Paula Reis', papel: 'Fiscal · Chapa Renova UEPA', assinado: false, hora: '' },
    ],
    destinoUniversidade: 'Procuradoria Jurídica — PROJUR/UEPA',
    destinoColegio: 'Direção Escolar / Conselho Escolar',
    encaminhadaPara: '',
  },
  {
    id: 'ata-2',
    codigo: 'ATA-2026-018',
    eleicaoId: 'el-6',
    titulo: 'Ata Final · Representação Discente CCSE 2026',
    data: '21/10/2026',
    status: 'Encaminhada',
    resumo:
      'Ata conclusiva da eleição presencial do Centro Acadêmico do CCSE, sem ressalvas ou recursos pendentes após prazo regimental.',
    votosChapas: [
      { chapa: 'Chapa Unidade CCSE', votos: 472 },
      { chapa: 'Chapa Movimento Livre', votos: 318 },
    ],
    eleitoresAptos: 920,
    quorumMinimo: 50,
    vencedora: 'Chapa Unidade CCSE',
    assinaturas: [
      { nome: 'Maria Silva', papel: 'Secretaria Geral', assinado: true, hora: '18:02' },
      { nome: 'Rafael Souza', papel: 'Comitê Eleitoral', assinado: true, hora: '18:05' },
    ],
    destinoUniversidade: 'Conselho Universitário — CONSUN',
    destinoColegio: 'Direção Escolar / Conselho Escolar',
    encaminhadaPara: 'Conselho Universitário — CONSUN',
  },
  {
    id: 'ata-3',
    codigo: 'ATA-2026-020',
    eleicaoId: 'el-3',
    titulo: 'Ata de Instalação · Líderes de Turma 2027',
    data: '13/12/2026',
    status: 'Rascunho',
    resumo:
      'Registro preliminar de abertura de inscrições para representantes de turma do Colégio Aplicação, com acompanhamento da comissão organizadora.',
    votosChapas: [
      { chapa: 'Chapa Participação 3º Ano', votos: 0 },
    ],
    eleitoresAptos: 540,
    quorumMinimo: 60,
    vencedora: 'Em apuração',
    assinaturas: [
      { nome: 'Beatriz Nunes', papel: 'Comissão Organizadora', assinado: false, hora: '' },
    ],
    destinoUniversidade: 'Secretaria Geral dos Órgãos Colegiados',
    destinoColegio: 'Conselho Escolar · Colégio Aplicação',
    encaminhadaPara: '',
  },
])

const selectedAtaId = ref(atas.value[0].id)
const universityBodies = [
  'Procuradoria Jurídica — PROJUR/UEPA',
  'Conselho Universitário — CONSUN',
  'Secretaria Geral dos Órgãos Colegiados',
]

const selectedAta = computed(
  () => atas.value.find((a) => a.id === selectedAtaId.value) || atas.value[0]
)

const totalVotosAta = computed(() =>
  selectedAta.value.votosChapas.reduce((acc, item) => acc + Number(item.votos || 0), 0)
)

const percentualQuorumAta = computed(() => {
  const aptos = Math.max(1, Number(selectedAta.value.eleitoresAptos || 1))
  return Math.round((totalVotosAta.value / aptos) * 1000) / 10
})

const quorumAtingidoAta = computed(
  () => percentualQuorumAta.value >= Number(selectedAta.value.quorumMinimo || 0)
)

function statusPillClass(status) {
  if (status === 'Encaminhada') return 'bg-uepa-blue text-white'
  if (status === 'Aguardando Assinaturas') return 'bg-uepa-red-soft text-uepa-red'
  return 'bg-canvas text-muted'
}

function preencherComEleicao(eleicaoId) {
  const el = store.eleicoes.find((item) => item.id === eleicaoId)
  if (!el) return
  selectedAta.value.eleicaoId = el.id
  selectedAta.value.titulo = `Ata de Eleição · ${el.titulo}`
  selectedAta.value.eleitoresAptos = el.eleitoresAptos
  selectedAta.value.quorumMinimo = el.quorumMinimo
  const votoPrincipal = Math.round(el.votosRegistrados * 0.62)
  const votoSecundario = Math.max(0, el.votosRegistrados - votoPrincipal)
  selectedAta.value.votosChapas = [
    { chapa: 'Chapa 10 · Principal', votos: votoPrincipal },
    { chapa: 'Chapa 20 · Oposição', votos: votoSecundario },
  ]
  selectedAta.value.vencedora =
    el.votosRegistrados > 0 ? 'Chapa 10 · Principal' : 'Aguardando votação'
  selectedAta.value.resumo = `Ata gerada a partir do pleito "${el.titulo}" (${el.campus}, modalidade ${el.modalidade}), totalizando ${new Intl.NumberFormat('pt-BR').format(el.votosRegistrados)} votos registrados sobre ${new Intl.NumberFormat('pt-BR').format(el.eleitoresAptos)} eleitores aptos.`
}

function criarNovaAta() {
  const primeiraEleicao = store.eleicoes[0]
  const nova = {
    id: `ata-${Date.now()}`,
    codigo: `ATA-2026-0${atas.value.length + 21}`,
    eleicaoId: primeiraEleicao?.id || '',
    titulo: `Ata de Eleição · ${primeiraEleicao?.titulo || 'Novo Registro'}`,
    data: new Date().toLocaleDateString('pt-BR'),
    status: 'Rascunho',
    resumo: 'Registro oficial lavrado no UEPAHUB para conferência da comissão e fiscais.',
    votosChapas: [
      { chapa: 'Chapa InovaSoft', votos: primeiraEleicao?.votosRegistrados || 0 },
    ],
    eleitoresAptos: primeiraEleicao?.eleitoresAptos || 500,
    quorumMinimo: primeiraEleicao?.quorumMinimo || 50,
    vencedora: 'A definir',
    assinaturas: [
      { nome: 'Comissão / Comitê Eleitoral', papel: 'Órgão Eleitoral', assinado: false, hora: '' },
      { nome: 'Fiscal de Chapa', papel: 'Fiscalização', assinado: false, hora: '' },
    ],
    destinoUniversidade: universityBodies[0],
    destinoColegio: 'Direção Escolar / Conselho Escolar',
    encaminhadaPara: '',
  }
  atas.value.unshift(nova)
  selectedAtaId.value = nova.id
}

function toggleAssinatura(assinatura) {
  assinatura.assinado = !assinatura.assinado
  assinatura.hora = assinatura.assinado
    ? new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    : ''
  if (selectedAta.value.assinaturas.every((a) => a.assinado) && selectedAta.value.status === 'Rascunho') {
    selectedAta.value.status = 'Aguardando Assinaturas'
  }
}

function encaminharAta() {
  const destino =
    store.instituicaoTipo === 'universidade'
      ? selectedAta.value.destinoUniversidade
      : selectedAta.value.destinoColegio.trim() || 'Direção Escolar'
  selectedAta.value.encaminhadaPara = destino
  selectedAta.value.status = 'Encaminhada'
}

function imprimirAta() {
  window.print()
}

const formatNumber = (val) => new Intl.NumberFormat('pt-BR').format(val)
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4 print:hidden">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Atas</h1>
        <p class="mt-1 text-sm text-muted">
          Lavratura oficial, assinaturas digitais e encaminhamento institucional das atas.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          @click="imprimirAta"
          class="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-[0_8px_30px_rgb(30,34,53,0.04)] hover:bg-uepa-blue-soft hover:text-uepa-blue"
        >
          <Printer class="h-4 w-4" aria-hidden="true" />
          Imprimir / PDF
        </button>
        <button
          type="button"
          @click="criarNovaAta"
          class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
        >
          <Plus class="h-4 w-4" aria-hidden="true" />
          Nova Ata
        </button>
      </div>
    </header>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <!-- Lista de Atas -->
      <aside class="space-y-3 xl:col-span-4 print:hidden">
        <div class="rounded-3xl bg-surface p-5 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-3">
          <h2 class="text-sm font-bold text-ink">Atas de Eleição</h2>

          <button
            v-for="ata in atas"
            :key="ata.id"
            type="button"
            @click="selectedAtaId = ata.id"
            class="w-full rounded-2xl p-4 text-left transition-all"
            :class="
              selectedAtaId === ata.id
                ? 'bg-uepa-blue-soft ring-2 ring-uepa-blue'
                : 'bg-canvas/70 hover:bg-canvas'
            "
          >
            <div class="flex items-center justify-between gap-2">
              <span class="tabular-nums text-[11px] font-bold text-uepa-blue">
                {{ ata.codigo }}
              </span>
              <span
                class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                :class="statusPillClass(ata.status)"
              >
                {{ ata.status }}
              </span>
            </div>
            <p class="mt-1.5 text-sm font-bold text-ink">{{ ata.titulo }}</p>
            <p class="tabular-nums mt-1 text-[11px] text-muted">Data: {{ ata.data }}</p>
          </button>
        </div>
      </aside>

      <!-- Editor / Pré-visualização Imprimível -->
      <div class="xl:col-span-8 print:col-span-12">
        <article
          class="rounded-3xl bg-surface p-5 sm:p-8 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-6 print:rounded-none print:p-0 print:shadow-none"
        >
          <!-- Barra de Preenchimento Automático (oculta na impressão) -->
          <div
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-canvas/70 p-4 print:hidden"
          >
            <div class="flex items-center gap-2 text-xs font-semibold text-ink">
              <FileText class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
              <span>Preencher automaticamente a partir de eleição:</span>
            </div>
            <select
              :value="selectedAta.eleicaoId"
              @change="preencherComEleicao($event.target.value)"
              class="w-full sm:w-auto rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold text-ink focus:border-uepa-blue focus:outline-none"
            >
              <option v-for="el in store.eleicoes" :key="el.id" :value="el.id">
                {{ el.titulo }}
              </option>
            </select>
          </div>

          <!-- Cabeçalho Oficial da Ata -->
          <div class="border-b border-line pb-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-uepa-blue">
                Universidade do Estado do Pará · UEPAHUB
              </span>
              <span
                class="tabular-nums rounded-full px-3 py-1 text-xs font-semibold print:border print:border-line"
                :class="statusPillClass(selectedAta.status)"
              >
                {{ selectedAta.status }}
              </span>
            </div>
            <input
              v-model="selectedAta.titulo"
              type="text"
              aria-label="Título da Ata"
              class="w-full border-0 bg-transparent p-0 text-lg sm:text-xl font-bold text-ink focus:outline-none"
            />
            <p class="tabular-nums text-xs text-muted">
              Código {{ selectedAta.codigo }} · Lavrada em {{ selectedAta.data }}
            </p>
          </div>

          <!-- Resumo do Processo -->
          <div class="space-y-2">
            <label class="block text-xs font-semibold uppercase tracking-wider text-muted">
              Resumo do Processo Eleitoral
            </label>
            <textarea
              v-model="selectedAta.resumo"
              rows="3"
              class="w-full rounded-2xl border border-line bg-canvas/40 p-4 text-sm leading-relaxed text-ink focus:border-uepa-blue focus:outline-none print:border-0 print:bg-transparent print:p-0"
            />
          </div>

          <!-- Votos por Chapa, Quórum e Vencedor -->
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div class="rounded-2xl bg-canvas/60 p-4 space-y-3 print:border print:border-line print:bg-white">
              <p class="text-xs font-bold uppercase tracking-wider text-muted">Votos por Chapa</p>
              <div
                v-for="(item, idx) in selectedAta.votosChapas"
                :key="idx"
                class="flex items-center justify-between gap-2 text-sm"
              >
                <span class="font-semibold text-ink">{{ item.chapa }}</span>
                <span class="tabular-nums font-bold text-uepa-blue">
                  {{ formatNumber(item.votos) }} votos
                </span>
              </div>
              <div class="border-t border-line pt-2 flex items-center justify-between text-xs font-bold text-ink">
                <span>Total Apurado</span>
                <span class="tabular-nums">{{ formatNumber(totalVotosAta) }}</span>
              </div>
            </div>

            <div class="rounded-2xl bg-canvas/60 p-4 space-y-3 print:border print:border-line print:bg-white">
              <p class="text-xs font-bold uppercase tracking-wider text-muted">
                Quórum & Proclamação
              </p>
              <div class="space-y-1 text-xs">
                <p class="tabular-nums text-ink">
                  Comparecimento: <strong>{{ percentualQuorumAta }}%</strong> ({{
                    formatNumber(totalVotosAta)
                  }}
                  / {{ formatNumber(selectedAta.eleitoresAptos) }})
                </p>
                <p
                  class="font-semibold"
                  :class="quorumAtingidoAta ? 'text-uepa-blue' : 'text-uepa-red'"
                >
                  {{
                    quorumAtingidoAta
                      ? `Quórum estatutário atingido (mín. ${selectedAta.quorumMinimo}%)`
                      : `Quórum mínimo de ${selectedAta.quorumMinimo}% não alcançado`
                  }}
                </p>
              </div>
              <div class="rounded-xl bg-uepa-blue-soft px-3.5 py-2.5 text-xs text-uepa-blue">
                Vencedora proclamada: <strong>{{ selectedAta.vencedora }}</strong>
              </div>
            </div>
          </div>

          <!-- Checklist de Assinaturas Digitais -->
          <div class="space-y-3">
            <h3 class="text-xs font-bold uppercase tracking-wider text-muted">
              Assinaturas Digitais (Comissão / Comitê e Fiscais)
            </h3>
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div
                v-for="(ass, idx) in selectedAta.assinaturas"
                :key="idx"
                class="flex items-center justify-between gap-2 rounded-2xl bg-canvas/60 px-4 py-3 print:border print:border-line print:bg-white"
              >
                <div class="min-w-0">
                  <p class="truncate text-xs font-bold text-ink">{{ ass.nome }}</p>
                  <p class="truncate text-[11px] text-muted">{{ ass.papel }}</p>
                </div>

                <button
                  type="button"
                  @click="toggleAssinatura(ass)"
                  class="shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors print:bg-transparent print:text-ink"
                  :class="
                    ass.assinado
                      ? 'bg-uepa-blue-soft text-uepa-blue'
                      : 'bg-surface text-muted hover:bg-uepa-blue hover:text-white'
                  "
                >
                  <Check v-if="ass.assinado" class="h-3 w-3" />
                  <span>{{ ass.assinado ? `Assinada · ${ass.hora}` : 'Assinar' }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Bloco de Encaminhamento Institucional -->
          <div class="rounded-3xl border border-line bg-canvas/40 p-5 space-y-4 print:hidden">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <ShieldCheck class="h-4 w-4 text-uepa-blue" aria-hidden="true" />
                <h3 class="text-sm font-bold text-ink">
                  Encaminhamento ({{
                    store.instituicaoTipo === 'universidade' ? 'Universidade' : 'Colégio'
                  }})
                </h3>
              </div>
              <span class="text-[11px] text-muted">
                Alterne o tipo institucional em Configurações se necessário
              </span>
            </div>

            <div
              v-if="store.instituicaoTipo === 'universidade'"
              class="flex flex-wrap items-center gap-3"
            >
              <select
                v-model="selectedAta.destinoUniversidade"
                class="min-w-[240px] flex-1 rounded-2xl border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink focus:border-uepa-blue focus:outline-none"
              >
                <option v-for="body in universityBodies" :key="body" :value="body">
                  {{ body }}
                </option>
              </select>
              <button
                type="button"
                @click="encaminharAta"
                class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <Send class="h-3.5 w-3.5" aria-hidden="true" />
                Encaminhar ao Órgão Jurídico
              </button>
            </div>

            <div v-else class="flex flex-wrap items-center gap-3">
              <input
                v-model="selectedAta.destinoColegio"
                type="text"
                placeholder="Destino de validação escolar (ex.: Direção Escolar)"
                class="min-w-[240px] flex-1 rounded-2xl border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink focus:border-uepa-blue focus:outline-none"
              />
              <button
                type="button"
                @click="encaminharAta"
                class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95"
              >
                <Send class="h-3.5 w-3.5" aria-hidden="true" />
                Encaminhar para Validação
              </button>
            </div>

            <div
              v-if="selectedAta.encaminhadaPara"
              class="flex items-center gap-2 rounded-2xl bg-uepa-blue-soft px-4 py-2.5 text-xs font-semibold text-uepa-blue"
            >
              <CheckCircle2 class="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ata encaminhada para: {{ selectedAta.encaminhadaPara }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
