<script setup>
import { computed, ref } from 'vue'
import { MoreHorizontal, Plus, X } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const statusFilters = ['Todas', 'Em Votação', 'Inscrições', 'Em Recurso', 'Encerrada']
const activeFilter = ref('Todas')
const selectedIds = ref([])
const openMenuId = ref(null)
const showModal = ref(false)

const novaEleicao = ref({
  titulo: '',
  tipoRepresentacao: 'CA',
  quorumMinimo: 50,
  votacaoFim: '28/12/2026',
})

const filteredEleicoes = computed(() => {
  if (activeFilter.value === 'Todas') return store.eleicoes
  return store.eleicoes.filter((e) => e.status === activeFilter.value)
})

const allSelected = computed(
  () =>
    filteredEleicoes.value.length > 0 &&
    filteredEleicoes.value.every((e) => selectedIds.value.includes(e.id))
)

function toggleSelectAll() {
  if (allSelected.value) {
    selectedIds.value = []
  } else {
    selectedIds.value = filteredEleicoes.value.map((e) => e.id)
  }
}

function toggleSelect(id) {
  if (selectedIds.value.includes(id)) {
    selectedIds.value = selectedIds.value.filter((item) => item !== id)
  } else {
    selectedIds.value.push(id)
  }
}

function statusPillClasses(status) {
  if (status === 'Em Recurso') return 'bg-uepa-red-soft text-uepa-red'
  if (status === 'Encerrada') return 'bg-canvas text-muted'
  return 'bg-uepa-blue-soft text-uepa-blue'
}

function toggleMenu(id) {
  openMenuId.value = openMenuId.value === id ? null : id
}

function changeStatus(id, status) {
  store.atualizarStatusEleicao(id, status)
  openMenuId.value = null
}

function criarEleicao() {
  if (!novaEleicao.value.titulo.trim()) return
  store.adicionarEleicao({
    titulo: novaEleicao.value.titulo.trim(),
    tipoRepresentacao: novaEleicao.value.tipoRepresentacao,
    quorumMinimo: Number(novaEleicao.value.quorumMinimo) || 50,
    prazos: {
      votacaoFim: novaEleicao.value.votacaoFim || '28/12/2026',
    },
  })
  novaEleicao.value = {
    titulo: '',
    tipoRepresentacao: 'CA',
    quorumMinimo: 50,
    votacaoFim: '28/12/2026',
  }
  showModal.value = false
}

const formatNumber = (val) => new Intl.NumberFormat('pt-BR').format(val)
</script>

<template>
  <section class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="text-base font-semibold tracking-tight text-ink">Gerenciar Eleições</h2>
        <p class="mt-0.5 text-xs text-muted">
          Acompanhe etapas, quórum configurável e prazos por processo eleitoral
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div class="flex flex-wrap items-center gap-1 rounded-full bg-canvas p-1">
          <button
            v-for="filter in statusFilters"
            :key="filter"
            type="button"
            @click="activeFilter = filter"
            class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
            :class="
              activeFilter === filter
                ? 'bg-surface text-uepa-blue shadow-sm'
                : 'text-muted hover:text-ink'
            "
          >
            {{ filter }}
          </button>
        </div>

        <button
          type="button"
          @click="showModal = true"
          class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
        >
          <Plus class="h-4 w-4" aria-hidden="true" />
          Nova Eleição
        </button>
      </div>
    </header>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[760px] text-left">
        <thead>
          <tr class="border-b border-line text-[11px] font-semibold uppercase tracking-wider text-muted">
            <th class="w-10 py-3 pl-2">
              <input
                type="checkbox"
                aria-label="Selecionar todas as eleições"
                :checked="allSelected"
                @change="toggleSelectAll"
                class="h-4 w-4 rounded border-line text-uepa-blue focus:ring-uepa-blue"
              />
            </th>
            <th class="py-3 pr-4">Eleição</th>
            <th class="py-3 pr-4">Representação</th>
            <th class="py-3 pr-4">Status</th>
            <th class="py-3 pr-4">Participação / Quórum</th>
            <th class="py-3 pr-4">Prazo Final</th>
            <th class="w-12 py-3 text-right pr-2">Ações</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line/70 text-sm">
          <tr
            v-for="eleicao in filteredEleicoes"
            :key="eleicao.id"
            class="transition-colors hover:bg-canvas/50"
          >
            <td class="py-4 pl-2">
              <input
                type="checkbox"
                :aria-label="`Selecionar ${eleicao.titulo}`"
                :checked="selectedIds.includes(eleicao.id)"
                @change="toggleSelect(eleicao.id)"
                class="h-4 w-4 rounded border-line text-uepa-blue focus:ring-uepa-blue"
              />
            </td>
            <td class="py-4 pr-4">
              <p class="font-semibold text-ink">{{ eleicao.titulo }}</p>
              <p class="mt-0.5 text-xs text-muted">
                {{ eleicao.campus }} · {{ eleicao.modalidade }}
              </p>
            </td>
            <td class="py-4 pr-4">
              <span
                class="inline-flex rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-ink"
              >
                {{ eleicao.tipoRepresentacao }}
              </span>
            </td>
            <td class="py-4 pr-4">
              <span
                class="inline-flex rounded-full px-3 py-1 text-xs font-semibold"
                :class="statusPillClasses(eleicao.status)"
              >
                {{ eleicao.status }}
              </span>
            </td>
            <td class="py-4 pr-4">
              <p class="tabular-nums text-sm font-semibold text-ink">
                {{ formatNumber(eleicao.votosRegistrados) }} /
                {{ formatNumber(eleicao.eleitoresAptos) }}
              </p>
              <p class="tabular-nums mt-0.5 text-xs text-muted">
                Quórum mínimo {{ eleicao.quorumMinimo }}%
              </p>
            </td>
            <td class="tabular-nums py-4 pr-4 text-xs font-medium text-muted">
              {{ eleicao.prazos.votacaoFim }}
            </td>
            <td class="relative py-4 pr-2 text-right">
              <button
                type="button"
                @click="toggleMenu(eleicao.id)"
                aria-label="Opções da eleição"
                class="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink"
              >
                <MoreHorizontal class="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                v-if="openMenuId === eleicao.id"
                class="absolute right-2 top-12 z-20 w-40 rounded-2xl bg-surface p-1.5 text-left shadow-lg ring-1 ring-line"
              >
                <button
                  type="button"
                  @click="changeStatus(eleicao.id, 'Em Votação')"
                  class="block w-full rounded-xl px-3 py-1.5 text-xs font-medium text-ink hover:bg-uepa-blue-soft hover:text-uepa-blue"
                >
                  Mover para Votação
                </button>
                <button
                  type="button"
                  @click="changeStatus(eleicao.id, 'Apuração')"
                  class="block w-full rounded-xl px-3 py-1.5 text-xs font-medium text-ink hover:bg-uepa-blue-soft hover:text-uepa-blue"
                >
                  Iniciar Apuração
                </button>
                <button
                  type="button"
                  @click="changeStatus(eleicao.id, 'Encerrada')"
                  class="block w-full rounded-xl px-3 py-1.5 text-xs font-medium text-uepa-red hover:bg-uepa-red-soft"
                >
                  Encerrar Eleição
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4 backdrop-blur-[1px]"
    >
      <div class="w-full max-w-md rounded-3xl bg-surface p-6 shadow-xl">
        <div class="mb-5 flex items-center justify-between">
          <h3 class="text-base font-bold text-ink">Nova Eleição</h3>
          <button
            type="button"
            @click="showModal = false"
            aria-label="Fechar modal"
            class="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-muted hover:text-ink"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <form @submit.prevent="criarEleicao" class="space-y-4">
          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Título da Eleição</label>
            <input
              v-model="novaEleicao.titulo"
              type="text"
              required
              placeholder="Ex.: Gestão CA Pedagogia 2027"
              class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Representação</label>
              <select
                v-model="novaEleicao.tipoRepresentacao"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              >
                <option value="CA">CA</option>
                <option value="DA">DA</option>
                <option value="Atlética">Atlética</option>
                <option value="Líderes de Turma">Líderes de Turma</option>
                <option value="Clubes">Clubes</option>
              </select>
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Quórum Mínimo (%)</label>
              <input
                v-model.number="novaEleicao.quorumMinimo"
                type="number"
                min="1"
                max="100"
                class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label class="mb-1.5 block text-xs font-semibold text-ink">Prazo Final</label>
            <input
              v-model="novaEleicao.votacaoFim"
              type="text"
              placeholder="DD/MM/AAAA"
              class="tabular-nums w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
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
              Criar Eleição
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
