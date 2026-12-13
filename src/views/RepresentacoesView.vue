<script setup>
import { computed, ref } from 'vue'
import { Building2, Plus, ShieldCheck, Trash2, UserCheck, Users, X } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const filters = ['Todas', 'CA', 'DA', 'Atlética', 'Grêmio', 'Turmas', 'Clubes']
const activeFilter = ref('Todas')
const drawerOpen = ref(false)

const repTypes = ['CA', 'DA', 'Atlética', 'Grêmio', 'Turmas', 'Clubes']

const form = ref({
  instituicaoTipo: 'universidade',
  tipo: 'CA',
  nome: '',
  campus: '',
  possuiEquipe: true,
  temPresidenteEleito: true,
  presidenteNome: '',
  cargos: [
    { titulo: '', titular: '' },
    { titulo: '', titular: '' },
  ],
})

const filteredRepresentacoes = computed(() => {
  if (activeFilter.value === 'Todas') return store.representacoes
  if (activeFilter.value === 'Turmas') {
    return store.representacoes.filter(
      (r) => r.tipo === 'Turmas' || r.tipo === 'Líderes de Turma'
    )
  }
  return store.representacoes.filter((r) => r.tipo === activeFilter.value)
})

function openDrawer() {
  form.value = {
    instituicaoTipo: store.instituicaoTipo,
    tipo: store.instituicaoTipo === 'colegio' ? 'Grêmio' : 'CA',
    nome: '',
    campus: store.instituicaoTipo === 'colegio' ? 'Colégio Aplicação' : 'Campus I · CCSE',
    possuiEquipe: true,
    temPresidenteEleito: true,
    presidenteNome: '',
    cargos: [{ titulo: '', titular: '' }],
  }
  drawerOpen.value = true
}

function addCargoRow() {
  form.value.cargos.push({ titulo: '', titular: '' })
}

function removeCargoRow(index) {
  if (form.value.cargos.length > 1) {
    form.value.cargos.splice(index, 1)
  }
}

function submitRepresentacao() {
  if (!form.value.nome.trim() || !form.value.campus.trim()) return

  store.adicionarRepresentacao({
    ...form.value,
  })
  drawerOpen.value = false
}
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Representações</h1>
        <p class="mt-1 text-sm text-muted">
          Estruture entidades estudantis, cargos dinâmicos e governança eleitoral.
        </p>
      </div>

      <button
        type="button"
        @click="openDrawer"
        class="inline-flex items-center gap-2 rounded-full bg-uepa-blue px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
      >
        <Plus class="h-4 w-4" aria-hidden="true" />
        Estruturar Representação
      </button>
    </header>

    <div class="flex flex-wrap items-center gap-2">
      <button
        v-for="pill in filters"
        :key="pill"
        type="button"
        @click="activeFilter = pill"
        class="rounded-full px-4 py-2 text-xs font-semibold transition-colors"
        :class="
          activeFilter === pill
            ? 'bg-uepa-blue text-white'
            : 'bg-surface text-muted shadow-[0_4px_16px_rgb(30,34,53,0.04)] hover:text-uepa-blue'
        "
      >
        {{ pill }}
      </button>
    </div>

    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="rep in filteredRepresentacoes"
        :key="rep.id"
        class="flex flex-col justify-between rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]"
      >
        <div class="space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
              <span
                class="inline-flex rounded-full bg-uepa-blue-soft px-3 py-1 text-xs font-semibold text-uepa-blue"
              >
                {{ rep.tipo }}
              </span>
              <span
                class="inline-flex rounded-full bg-canvas px-3 py-1 text-xs font-medium text-muted"
              >
                {{ rep.instituicaoTipo === 'colegio' ? 'Colégio' : 'Universidade' }}
              </span>
            </div>

            <span
              class="tabular-nums inline-flex items-center gap-1 text-xs font-medium text-muted"
            >
              <Users class="h-3.5 w-3.5" aria-hidden="true" />
              {{ rep.membros }}
            </span>
          </div>

          <div>
            <h2 class="text-base font-bold text-ink">{{ rep.nome }}</h2>
            <p class="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
              <Building2 class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {{ rep.campus }}
            </p>
          </div>

          <div class="space-y-2">
            <p class="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Cargos cadastrados
            </p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(cargo, idx) in rep.cargos"
                :key="idx"
                class="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs text-ink"
              >
                <span class="font-semibold">{{ cargo.titulo }}</span>
                <span class="text-muted">· {{ cargo.titular || 'Em aberto' }}</span>
              </span>
            </div>
          </div>
        </div>

        <div class="mt-5 border-t border-line pt-4">
          <div
            v-if="rep.temPresidenteEleito"
            class="flex items-start gap-2.5 rounded-2xl bg-uepa-blue-soft/70 p-3"
          >
            <UserCheck class="mt-0.5 h-4 w-4 shrink-0 text-uepa-blue" aria-hidden="true" />
            <div class="min-w-0">
              <p class="text-xs font-semibold text-uepa-blue">
                Presidente Eleito: {{ rep.presidenteNome || 'Definido' }}
              </p>
              <p class="mt-0.5 text-[11px] text-muted">
                Registra comitê eleitoral e habilita chapas.
              </p>
            </div>
          </div>

          <div v-else class="flex items-start gap-2.5 rounded-2xl bg-uepa-red-soft/70 p-3">
            <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-uepa-red" aria-hidden="true" />
            <div class="min-w-0">
              <p class="text-xs font-semibold text-uepa-red">Sem Presidente Eleito</p>
              <p class="mt-0.5 text-[11px] text-muted">
                Instituição/comissão conduz a organização inicial.
              </p>
            </div>
          </div>
        </div>
      </article>
    </div>

    <div
      v-if="drawerOpen"
      class="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-[1px]"
      @click.self="drawerOpen = false"
    >
      <div class="flex h-full w-full max-w-lg flex-col bg-surface shadow-2xl">
        <header class="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 class="text-lg font-bold text-ink">Estruturar Representação</h2>
            <p class="text-xs text-muted">Configure equipe, cargos dinâmicos e presidência</p>
          </div>
          <button
            type="button"
            @click="drawerOpen = false"
            aria-label="Fechar painel"
            class="flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-muted hover:text-ink"
          >
            <X class="h-4 w-4" />
          </button>
        </header>

        <form @submit.prevent="submitRepresentacao" class="flex-1 space-y-5 overflow-y-auto p-6">
          <div class="space-y-2">
            <label class="block text-xs font-semibold text-ink">Tipo de Instituição</label>
            <div class="inline-flex rounded-full bg-canvas p-1">
              <button
                type="button"
                @click="form.instituicaoTipo = 'universidade'"
                class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
                :class="
                  form.instituicaoTipo === 'universidade'
                    ? 'bg-uepa-blue text-white'
                    : 'text-muted hover:text-ink'
                "
              >
                Universidade
              </button>
              <button
                type="button"
                @click="form.instituicaoTipo = 'colegio'"
                class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
                :class="
                  form.instituicaoTipo === 'colegio'
                    ? 'bg-uepa-blue text-white'
                    : 'text-muted hover:text-ink'
                "
              >
                Colégio
              </button>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-xs font-semibold text-ink">Tipo de Representação</label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="tipo in repTypes"
                :key="tipo"
                type="button"
                @click="form.tipo = tipo"
                class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors"
                :class="
                  form.tipo === tipo
                    ? 'bg-uepa-blue text-white'
                    : 'bg-canvas text-muted hover:text-uepa-blue'
                "
              >
                {{ tipo }}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Nome da Entidade</label>
              <input
                v-model="form.nome"
                type="text"
                required
                placeholder="Ex.: CA de Medicina"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>
            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Campus / Unidade</label>
              <input
                v-model="form.campus"
                type="text"
                required
                placeholder="Ex.: Campus II · CCBS"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>
          </div>

          <div class="space-y-3 rounded-3xl bg-canvas/70 p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold text-ink"
                >Já existe equipe de representação?</span
              >
              <div class="inline-flex rounded-full bg-surface p-1">
                <button
                  type="button"
                  @click="form.possuiEquipe = true"
                  class="rounded-full px-3.5 py-1 text-xs font-semibold transition-colors"
                  :class="form.possuiEquipe ? 'bg-uepa-blue text-white' : 'text-muted'"
                >
                  Sim
                </button>
                <button
                  type="button"
                  @click="form.possuiEquipe = false"
                  class="rounded-full px-3.5 py-1 text-xs font-semibold transition-colors"
                  :class="!form.possuiEquipe ? 'bg-uepa-blue text-white' : 'text-muted'"
                >
                  Não
                </button>
              </div>
            </div>

            <p class="text-[11px] text-muted">
              {{
                form.possuiEquipe
                  ? 'Informe os cargos atuais e os respectivos membros eleitos.'
                  : 'Crie livremente os cargos que comporão a estrutura inicial.'
              }}
            </p>

            <div class="space-y-2">
              <div
                v-for="(cargo, idx) in form.cargos"
                :key="idx"
                class="flex items-center gap-2"
              >
                <input
                  v-model="cargo.titulo"
                  type="text"
                  required
                  placeholder="Nome do cargo"
                  class="flex-1 rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
                />
                <input
                  v-if="form.possuiEquipe"
                  v-model="cargo.titular"
                  type="text"
                  placeholder="Membro eleito"
                  class="flex-1 rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
                />
                <button
                  type="button"
                  @click="removeCargoRow(idx)"
                  :disabled="form.cargos.length === 1"
                  aria-label="Remover cargo"
                  class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-muted hover:text-uepa-red disabled:opacity-40"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                @click="addCargoRow"
                class="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1.5 text-xs font-semibold text-uepa-blue hover:bg-uepa-blue-soft"
              >
                <Plus class="h-3.5 w-3.5" />
                Adicionar cargo
              </button>
            </div>
          </div>

          <div class="space-y-3 rounded-3xl bg-canvas/70 p-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold text-ink">Há presidente eleito?</span>
              <div class="inline-flex rounded-full bg-surface p-1">
                <button
                  type="button"
                  @click="form.temPresidenteEleito = true"
                  class="rounded-full px-3.5 py-1 text-xs font-semibold transition-colors"
                  :class="form.temPresidenteEleito ? 'bg-uepa-blue text-white' : 'text-muted'"
                >
                  Sim
                </button>
                <button
                  type="button"
                  @click="form.temPresidenteEleito = false"
                  class="rounded-full px-3.5 py-1 text-xs font-semibold transition-colors"
                  :class="!form.temPresidenteEleito ? 'bg-uepa-red text-white' : 'text-muted'"
                >
                  Não
                </button>
              </div>
            </div>

            <div v-if="form.temPresidenteEleito" class="space-y-3">
              <input
                v-model="form.presidenteNome"
                type="text"
                placeholder="Nome do Presidente Eleito"
                class="w-full rounded-2xl border border-line bg-surface px-3.5 py-2 text-xs text-ink focus:border-uepa-blue focus:outline-none"
              />
              <div class="rounded-2xl bg-uepa-blue-soft p-3 text-xs text-uepa-blue">
                <strong>Regra ativa:</strong> Com Presidente Eleito, o presidente registra a
                comissão/comitê eleitoral e habilita a inscrição das chapas.
              </div>
            </div>

            <div v-else class="rounded-2xl bg-uepa-red-soft p-3 text-xs text-uepa-red">
              <strong>Regra ativa:</strong> Sem Presidente Eleito, a própria instituição ou comissão
              provisória assume a organização e condução do processo.
            </div>
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button
              type="button"
              @click="drawerOpen = false"
              class="rounded-full bg-canvas px-4 py-2.5 text-xs font-semibold text-muted hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="rounded-full bg-uepa-blue px-6 py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              Salvar Representação
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
