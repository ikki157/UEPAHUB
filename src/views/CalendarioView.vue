<script setup>
import { computed, ref } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight, Clock, List, MapPin, Plus, X } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const viewMode = ref('mensal') // 'mensal' | 'lista'
const activeCategory = ref('Todos')
const currentMonthIndex = ref(11) // Dezembro (0-indexed)
const currentYear = ref(2026)
const selectedDay = ref(15)
const showModal = ref(false)

const monthNames = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]

const categories = [
  {
    id: 'Debates',
    label: 'Debates',
    pillActive: 'bg-[#2D3688] text-white',
    pillIdle: 'bg-surface text-[#2D3688] ring-1 ring-[#2D3688]/20 hover:bg-[#EEF0FA]',
    badge: 'bg-[#2D3688] text-white',
    dot: 'bg-[#2D3688]',
  },
  {
    id: 'Atividades de Chapas',
    label: 'Atividades de Chapas',
    pillActive: 'bg-[#EEF0FA] text-[#2D3688] ring-2 ring-[#2D3688]',
    pillIdle: 'bg-[#EEF0FA] text-[#2D3688] hover:ring-1 hover:ring-[#2D3688]/30',
    badge: 'bg-[#EEF0FA] text-[#2D3688]',
    dot: 'bg-[#2D3688]',
  },
  {
    id: 'Reuniões/Eventos',
    label: 'Reuniões/Eventos',
    pillActive: 'bg-[#64748B] text-white',
    pillIdle: 'bg-surface text-[#64748B] ring-1 ring-[#64748B]/20 hover:bg-canvas',
    badge: 'bg-[#64748B] text-white',
    dot: 'bg-[#64748B]',
  },
  {
    id: 'Prazos Eleitorais/Votação/Apuração',
    label: 'Prazos Eleitorais/Votação/Apuração',
    pillActive: 'bg-[#E30613] text-white',
    pillIdle: 'bg-surface text-[#E30613] ring-1 ring-[#E30613]/20 hover:bg-[#FEECEE]',
    badge: 'bg-[#E30613] text-white',
    dot: 'bg-[#E30613]',
  },
]

const events = ref([
  {
    id: 'ev-1',
    titulo: 'Debate Oficial · Chapas CA Engenharia',
    categoria: 'Debates',
    data: '2026-12-10',
    horario: '18:30',
    local: 'Auditório CCSE · Campus I',
    vinculo: 'Gestão CA Engenharia de Software 2027',
  },
  {
    id: 'ev-2',
    titulo: 'Panfletagem e Roda de Conversa · Chapa InovaSoft',
    categoria: 'Atividades de Chapas',
    data: '2026-12-12',
    horario: '14:00',
    local: 'Bloco Central · Campus I',
    vinculo: 'CA de Engenharia de Software',
  },
  {
    id: 'ev-3',
    titulo: 'Reunião Ordinária da Comissão Eleitoral',
    categoria: 'Reuniões/Eventos',
    data: '2026-12-14',
    horario: '10:00',
    local: 'Sala de Colegiados · CCNT',
    vinculo: 'DA de Ciências Naturais',
  },
  {
    id: 'ev-4',
    titulo: 'Encerramento da Votação e Início da Apuração',
    categoria: 'Prazos Eleitorais/Votação/Apuração',
    data: '2026-12-15',
    horario: '20:00',
    local: 'Urna Online & Presencial',
    vinculo: 'Gestão CA Engenharia de Software 2027',
  },
  {
    id: 'ev-5',
    titulo: 'Votação Diretoria Executiva · Atlética Tucunaré',
    categoria: 'Prazos Eleitorais/Votação/Apuração',
    data: '2026-12-16',
    horario: '08:00 - 21:00',
    local: 'Campus III · CEDF',
    vinculo: 'Diretoria Executiva · Atlética Tucunaré',
  },
  {
    id: 'ev-6',
    titulo: 'Apresentação de Propostas · Líderes de Turma',
    categoria: 'Debates',
    data: '2026-12-19',
    horario: '09:30',
    local: 'Pátio Central · Colégio Aplicação',
    vinculo: 'Comissão de Líderes de Turma · 2027',
  },
])

const novoEvento = ref({
  titulo: '',
  categoria: 'Debates',
  data: '2026-12-18',
  horario: '15:00',
  local: 'Campus I · CCSE',
  vinculo: '',
})

const vinculoOptions = computed(() => [
  ...store.eleicoes.map((e) => e.titulo),
  ...store.representacoes.map((r) => r.nome),
])

const filteredEvents = computed(() => {
  const list =
    activeCategory.value === 'Todos'
      ? events.value
      : events.value.filter((ev) => ev.categoria === activeCategory.value)

  return [...list].sort((a, b) => a.data.localeCompare(b.data))
})

const daysInMonth = computed(() => {
  const total = new Date(currentYear.value, currentMonthIndex.value + 1, 0).getDate()
  const firstWeekday = new Date(currentYear.value, currentMonthIndex.value, 1).getDay()
  const cells = []

  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push({ day: null, dateStr: null, items: [] })
  }

  for (let d = 1; d <= total; d += 1) {
    const mm = String(currentMonthIndex.value + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    const dateStr = `${currentYear.value}-${mm}-${dd}`
    const items = filteredEvents.value.filter((ev) => ev.data === dateStr)
    cells.push({ day: d, dateStr, items })
  }

  return cells
})

const selectedDayStr = computed(() => {
  const mm = String(currentMonthIndex.value + 1).padStart(2, '0')
  const dd = String(selectedDay.value).padStart(2, '0')
  return `${currentYear.value}-${mm}-${dd}`
})

const selectedDayEvents = computed(() =>
  filteredEvents.value.filter((ev) => ev.data === selectedDayStr.value)
)

function getCategoryStyle(catId) {
  return categories.find((c) => c.id === catId) || categories[0]
}

function prevMonth() {
  if (currentMonthIndex.value === 0) {
    currentMonthIndex.value = 11
    currentYear.value -= 1
  } else {
    currentMonthIndex.value -= 1
  }
  selectedDay.value = 1
}

function nextMonth() {
  if (currentMonthIndex.value === 11) {
    currentMonthIndex.value = 0
    currentYear.value += 1
  } else {
    currentMonthIndex.value += 1
  }
  selectedDay.value = 1
}

function openAddModal() {
  novoEvento.value = {
    titulo: '',
    categoria: 'Debates',
    data: selectedDayStr.value,
    horario: '14:00',
    local: '',
    vinculo: vinculoOptions.value[0] || '',
  }
  showModal.value = true
}

function adicionarEvento() {
  if (!novoEvento.value.titulo.trim() || !novoEvento.value.data) return
  events.value.push({
    id: `ev-${Date.now()}`,
    titulo: novoEvento.value.titulo.trim(),
    categoria: novoEvento.value.categoria,
    data: novoEvento.value.data,
    horario: novoEvento.value.horario || 'A definir',
    local: novoEvento.value.local.trim() || 'A definir',
    vinculo: novoEvento.value.vinculo || 'Geral UEPA',
  })
  showModal.value = false
}

function formatBrDate(isoDate) {
  const [y, m, d] = isoDate.split('-')
  return `${d}/${m}/${y}`
}
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Calendário</h1>
        <p class="mt-1 text-sm text-muted">
          Agenda institucional de debates, reuniões, ações de chapas e prazos eleitorais.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="inline-flex rounded-full bg-surface p-1 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
          <button
            type="button"
            @click="viewMode = 'mensal'"
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
            :class="viewMode === 'mensal' ? 'bg-uepa-blue text-white' : 'text-muted hover:text-ink'"
          >
            <CalendarDays class="h-3.5 w-3.5" aria-hidden="true" />
            Mensal
          </button>
          <button
            type="button"
            @click="viewMode = 'lista'"
            class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
            :class="viewMode === 'lista' ? 'bg-uepa-blue text-white' : 'text-muted hover:text-ink'"
          >
            <List class="h-3.5 w-3.5" aria-hidden="true" />
            Lista
          </button>
        </div>

        <button
          type="button"
          @click="openAddModal"
          class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
        >
          <Plus class="h-4 w-4" aria-hidden="true" />
          Novo Evento
        </button>
      </div>
    </header>

    <!-- Filtros de Categoria -->
    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        @click="activeCategory = 'Todos'"
        class="rounded-full px-4 py-2 text-xs font-semibold transition-colors"
        :class="
          activeCategory === 'Todos'
            ? 'bg-ink text-white'
            : 'bg-surface text-muted shadow-[0_4px_16px_rgb(30,34,53,0.04)] hover:text-ink'
        "
      >
        Todos
      </button>

      <button
        v-for="cat in categories"
        :key="cat.id"
        type="button"
        @click="activeCategory = cat.id"
        class="rounded-full px-4 py-2 text-xs font-semibold transition-all"
        :class="activeCategory === cat.id ? cat.pillActive : cat.pillIdle"
      >
        {{ cat.label }}
      </button>
    </div>

    <!-- Visão Mensal -->
    <div v-if="viewMode === 'mensal'" class="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div class="rounded-3xl bg-surface p-4 sm:p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] xl:col-span-8">
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-base font-bold text-ink">
            {{ monthNames[currentMonthIndex] }} <span class="tabular-nums">{{ currentYear }}</span>
          </h2>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              @click="prevMonth"
              aria-label="Mês anterior"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-ink hover:bg-uepa-blue-soft hover:text-uepa-blue"
            >
              <ChevronLeft class="h-4 w-4" />
            </button>
            <button
              type="button"
              @click="nextMonth"
              aria-label="Próximo mês"
              class="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-ink hover:bg-uepa-blue-soft hover:text-uepa-blue"
            >
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>
        </div>

        <div class="grid grid-cols-7 gap-1 sm:gap-2 text-center text-[11px] font-semibold text-muted mb-2">
          <span>Dom</span>
          <span>Seg</span>
          <span>Ter</span>
          <span>Qua</span>
          <span>Qui</span>
          <span>Sex</span>
          <span>Sáb</span>
        </div>

        <div class="grid grid-cols-7 gap-1 sm:gap-2">
          <div
            v-for="(cell, idx) in daysInMonth"
            :key="idx"
            class="min-h-[56px] sm:min-h-[84px]"
          >
            <button
              v-if="cell.day"
              type="button"
              @click="selectedDay = cell.day"
              class="flex h-full w-full flex-col items-start justify-between rounded-2xl p-1.5 sm:p-2 text-left transition-colors"
              :class="
                selectedDay === cell.day
                  ? 'bg-uepa-blue-soft ring-2 ring-uepa-blue'
                  : 'bg-canvas/60 hover:bg-canvas'
              "
            >
              <span
                class="tabular-nums text-xs font-bold"
                :class="selectedDay === cell.day ? 'text-uepa-blue' : 'text-ink'"
              >
                {{ cell.day }}
              </span>

              <div v-if="cell.items.length" class="w-full space-y-1">
                <div class="flex flex-wrap gap-1 sm:hidden">
                  <span
                    v-for="ev in cell.items.slice(0, 3)"
                    :key="ev.id"
                    class="h-1.5 w-1.5 rounded-full"
                    :class="getCategoryStyle(ev.categoria).dot"
                  />
                </div>
                <div class="hidden sm:flex sm:flex-col sm:gap-1">
                  <span
                    v-for="ev in cell.items.slice(0, 2)"
                    :key="ev.id"
                    class="block truncate rounded-full px-2 py-0.5 text-[10px] font-semibold"
                    :class="getCategoryStyle(ev.categoria).badge"
                  >
                    {{ ev.titulo }}
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- Detalhes do dia selecionado -->
      <div class="rounded-3xl bg-surface p-5 sm:p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] xl:col-span-4 space-y-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider text-muted">Agenda do Dia</p>
          <h3 class="tabular-nums text-base font-bold text-ink">
            {{ formatBrDate(selectedDayStr) }}
          </h3>
        </div>

        <div v-if="selectedDayEvents.length" class="space-y-3">
          <article
            v-for="ev in selectedDayEvents"
            :key="ev.id"
            class="rounded-2xl bg-canvas/70 p-4 space-y-2"
          >
            <span
              class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              :class="getCategoryStyle(ev.categoria).badge"
            >
              {{ ev.categoria }}
            </span>
            <h4 class="text-sm font-bold text-ink">{{ ev.titulo }}</h4>
            <p class="text-xs font-medium text-uepa-blue">{{ ev.vinculo }}</p>
            <div class="flex flex-wrap gap-3 text-[11px] text-muted">
              <span class="tabular-nums inline-flex items-center gap-1">
                <Clock class="h-3.5 w-3.5" aria-hidden="true" />
                {{ ev.horario }}
              </span>
              <span class="inline-flex items-center gap-1">
                <MapPin class="h-3.5 w-3.5" aria-hidden="true" />
                {{ ev.local }}
              </span>
            </div>
          </article>
        </div>

        <p v-else class="rounded-2xl bg-canvas/50 p-6 text-center text-xs text-muted">
          Nenhum compromisso registrado para esta data.
        </p>
      </div>
    </div>

    <!-- Visão em Lista -->
    <div v-else class="rounded-3xl bg-surface p-5 sm:p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-3">
      <article
        v-for="ev in filteredEvents"
        :key="ev.id"
        class="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas/70 px-4 py-4 sm:px-5"
      >
        <div class="min-w-0 flex-1 space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="tabular-nums rounded-full bg-surface px-3 py-0.5 text-xs font-bold text-ink"
            >
              {{ formatBrDate(ev.data) }}
            </span>
            <span
              class="rounded-full px-3 py-0.5 text-[11px] font-semibold"
              :class="getCategoryStyle(ev.categoria).badge"
            >
              {{ ev.categoria }}
            </span>
          </div>
          <h3 class="text-sm font-bold text-ink">{{ ev.titulo }}</h3>
          <p class="text-xs text-muted">
            {{ ev.vinculo }} · {{ ev.local }} · <span class="tabular-nums">{{ ev.horario }}</span>
          </p>
        </div>
      </article>
    </div>

    <!-- Modal Novo Evento -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4 backdrop-blur-[1px]"
      @click.self="showModal = false"
    >
      <div class="w-full max-w-md rounded-3xl bg-surface p-6 shadow-xl">
        <div class="mb-5 flex items-center justify-between">
          <h2 class="text-base font-bold text-ink">Novo Evento Institucional</h2>
          <button
            type="button"
            @click="showModal = false"
            aria-label="Fechar modal"
            class="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-muted hover:text-ink"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <form @submit.prevent="adicionarEvento" class="space-y-4">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Título do Evento</label>
            <input
              v-model="novoEvento.titulo"
              type="text"
              required
              placeholder="Ex.: Debate de Chapas · Campus II"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Categoria</label>
            <select
              v-model="novoEvento.categoria"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            >
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.label }}
              </option>
            </select>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">
              Representação ou Eleição Vinculada
            </label>
            <select
              v-model="novoEvento.vinculo"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            >
              <option v-for="opt in vinculoOptions" :key="opt" :value="opt">
                {{ opt }}
              </option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Data</label>
              <input
                v-model="novoEvento.data"
                type="date"
                required
                class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Horário</label>
              <input
                v-model="novoEvento.horario"
                type="text"
                placeholder="14:00"
                class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Local</label>
            <input
              v-model="novoEvento.local"
              type="text"
              placeholder="Auditório / Sala / Ambiente Virtual"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              @click="showModal = false"
              class="rounded-full bg-canvas px-4 py-2 text-xs font-semibold text-muted hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="rounded-full bg-uepa-blue px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
            >
              Salvar Evento
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
