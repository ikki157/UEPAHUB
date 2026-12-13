<script setup>
import { computed, ref } from 'vue'
import { AlertTriangle, Check, CheckCircle2, ShieldAlert, UserCog, X } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const activeTab = ref('pendentes')
const drawerUserId = ref(null)

const roleOptions = [
  'Instituição',
  'Presidente Eleito',
  'Comissão/Comitê Eleitoral',
  'Chapa',
  'Fiscal de Chapa',
  'Eleitor',
]

const roleForm = ref({
  contexto: 'Institucional (Geral)',
  papel: 'Eleitor',
  chapaVinculada: '',
})

const selectedUser = computed(() =>
  store.usuarios.find((u) => u.id === drawerUserId.value) || null
)

const contextOptions = computed(() => [
  'Institucional (Geral)',
  ...store.representacoes.map((r) => r.nome),
])

const isSupervisoryRole = (papel) =>
  papel === 'Presidente Eleito' || papel === 'Comissão/Comitê Eleitoral'

const isCompetingRole = (papel, chapaVinculada) =>
  papel === 'Chapa' || papel === 'Fiscal de Chapa' || Boolean(chapaVinculada)

const hasConflict = computed(() => {
  if (!selectedUser.value) return false
  const combined = [
    ...selectedUser.value.papeis,
    {
      contexto: roleForm.value.contexto,
      papel: roleForm.value.papel,
      chapaVinculada: roleForm.value.chapaVinculada,
    },
  ]

  const holdsSupervisory = combined.some((p) => isSupervisoryRole(p.papel))
  const holdsCompeting = combined.some((p) => isCompetingRole(p.papel, p.chapaVinculada))
  return holdsSupervisory && holdsCompeting
})

function openRoleDrawer(user) {
  drawerUserId.value = user.id
  roleForm.value = {
    contexto: contextOptions.value[0],
    papel: 'Eleitor',
    chapaVinculada: '',
  }
}

function submitRole() {
  if (!selectedUser.value || hasConflict.value) return
  store.atribuirPapelUsuario(selectedUser.value.id, { ...roleForm.value })
  roleForm.value.chapaVinculada = ''
}

function roleBadgeClass(papel) {
  if (papel === 'Chapa' || papel === 'Fiscal de Chapa') {
    return 'bg-uepa-red-soft text-uepa-red'
  }
  if (papel === 'Eleitor') {
    return 'bg-canvas text-muted'
  }
  return 'bg-uepa-blue-soft text-uepa-blue'
}
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Usuários</h1>
        <p class="mt-1 text-sm text-muted">
          Validação de autocadastros e atribuição contextual de papéis eleitorais.
        </p>
      </div>
    </header>

    <div class="inline-flex flex-wrap items-center gap-2 rounded-full bg-surface p-1.5 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
      <button
        type="button"
        @click="activeTab = 'pendentes'"
        class="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
        :class="
          activeTab === 'pendentes'
            ? 'bg-uepa-blue text-white'
            : 'text-muted hover:text-ink'
        "
      >
        <span>Aprovações Pendentes</span>
        <span
          class="tabular-nums inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold"
          :class="
            activeTab === 'pendentes'
              ? 'bg-uepa-red text-white'
              : 'bg-uepa-red-soft text-uepa-red'
          "
        >
          {{ store.usuariosPendentes.length }}
        </span>
      </button>

      <button
        type="button"
        @click="activeTab = 'ativos'"
        class="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
        :class="
          activeTab === 'ativos'
            ? 'bg-uepa-blue text-white'
            : 'text-muted hover:text-ink'
        "
      >
        <span>Usuários Ativos</span>
        <span
          class="tabular-nums inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold"
          :class="
            activeTab === 'ativos'
              ? 'bg-white text-uepa-blue'
              : 'bg-uepa-blue-soft text-uepa-blue'
          "
        >
          {{ store.usuariosAtivos.length }}
        </span>
      </button>
    </div>

    <div
      v-if="activeTab === 'pendentes'"
      class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]"
    >
      <div v-if="store.usuariosPendentes.length" class="space-y-3">
        <div
          v-for="user in store.usuariosPendentes"
          :key="user.id"
          class="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas/70 px-5 py-4"
        >
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <p class="text-sm font-bold text-ink">{{ user.nome }}</p>
              <span
                class="tabular-nums rounded-full bg-uepa-blue-soft px-2.5 py-0.5 text-[11px] font-semibold text-uepa-blue"
              >
                Mat. {{ user.matricula }}
              </span>
              <span class="text-xs text-muted">{{ user.solicitadoEm }}</span>
            </div>
            <p class="text-xs text-muted">{{ user.email }} · {{ user.campus }}</p>
          </div>

          <div class="flex items-center gap-2">
            <button
              type="button"
              @click="store.aprovarUsuario(user.id)"
              class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
            >
              <Check class="h-3.5 w-3.5" aria-hidden="true" />
              Aprovar
            </button>
            <button
              type="button"
              @click="store.recusarUsuario(user.id)"
              class="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-muted transition-colors hover:bg-uepa-red-soft hover:text-uepa-red"
            >
              <X class="h-3.5 w-3.5" aria-hidden="true" />
              Recusar
            </button>
          </div>
        </div>
      </div>

      <div v-else class="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle2 class="mb-2 h-8 w-8 text-uepa-blue" aria-hidden="true" />
        <p class="text-sm font-semibold text-ink">Nenhuma conta aguardando validação</p>
        <p class="mt-1 text-xs text-muted">Todos os autocadastros institucionais foram analisados.</p>
      </div>
    </div>

    <div
      v-else
      class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]"
    >
      <div class="overflow-x-auto">
        <table class="w-full min-w-[740px] text-left">
          <thead>
            <tr class="border-b border-line text-[11px] font-semibold uppercase tracking-wider text-muted">
              <th class="py-3 pr-4">Usuário</th>
              <th class="py-3 pr-4">Campus / Vínculo</th>
              <th class="py-3 pr-4">Papéis Contextuais</th>
              <th class="py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line/70 text-sm">
            <tr v-for="user in store.usuariosAtivos" :key="user.id" class="hover:bg-canvas/40">
              <td class="py-4 pr-4">
                <p class="font-semibold text-ink">{{ user.nome }}</p>
                <p class="tabular-nums text-xs text-muted">
                  {{ user.email }} · Mat. {{ user.matricula }}
                </p>
              </td>
              <td class="py-4 pr-4 text-xs font-medium text-muted">{{ user.campus }}</td>
              <td class="py-4 pr-4">
                <div class="flex flex-wrap gap-1.5">
                  <span
                    v-for="(item, idx) in user.papeis"
                    :key="idx"
                    class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
                    :class="roleBadgeClass(item.papel)"
                  >
                    <span>{{ item.papel }}</span>
                    <span class="font-normal opacity-80">· {{ item.contexto }}</span>
                    <span v-if="item.chapaVinculada" class="font-semibold">
                      ({{ item.chapaVinculada }})
                    </span>
                  </span>
                </div>
              </td>
              <td class="py-4 text-right">
                <button
                  type="button"
                  @click="openRoleDrawer(user)"
                  class="inline-flex items-center gap-1.5 rounded-full bg-uepa-blue-soft px-3.5 py-1.5 text-xs font-semibold text-uepa-blue transition-colors hover:bg-uepa-blue hover:text-white"
                >
                  <UserCog class="h-3.5 w-3.5" aria-hidden="true" />
                  Atribuir Papel
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div
      v-if="selectedUser"
      class="fixed inset-0 z-50 flex justify-end bg-ink/30 backdrop-blur-[1px]"
      @click.self="drawerUserId = null"
    >
      <div class="flex h-full w-full max-w-md flex-col bg-surface shadow-2xl">
        <header class="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 class="text-lg font-bold text-ink">Atribuição Contextual</h2>
            <p class="text-xs text-muted">{{ selectedUser.nome }} · {{ selectedUser.campus }}</p>
          </div>
          <button
            type="button"
            @click="drawerUserId = null"
            aria-label="Fechar painel"
            class="flex h-9 w-9 items-center justify-center rounded-full bg-canvas text-muted hover:text-ink"
          >
            <X class="h-4 w-4" />
          </button>
        </header>

        <div class="flex-1 space-y-6 overflow-y-auto p-6">
          <div class="space-y-2.5">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">
              Papéis Atuais
            </h3>
            <div v-if="selectedUser.papeis.length" class="space-y-2">
              <div
                v-for="(item, idx) in selectedUser.papeis"
                :key="idx"
                class="flex items-center justify-between gap-2 rounded-2xl bg-canvas/70 px-3.5 py-2.5"
              >
                <div class="min-w-0">
                  <span
                    class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    :class="roleBadgeClass(item.papel)"
                  >
                    {{ item.papel }}
                  </span>
                  <p class="mt-1 truncate text-xs text-ink">
                    {{ item.contexto }}
                    <span v-if="item.chapaVinculada" class="font-semibold text-uepa-red">
                      · {{ item.chapaVinculada }}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  @click="store.removerPapelUsuario(selectedUser.id, idx)"
                  aria-label="Remover papel"
                  class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface text-muted hover:text-uepa-red"
                >
                  <X class="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p v-else class="text-xs text-muted">Nenhum papel atribuído.</p>
          </div>

          <form @submit.prevent="submitRole" class="space-y-4 border-t border-line pt-5">
            <h3 class="text-xs font-semibold uppercase tracking-wider text-muted">
              Adicionar Novo Papel
            </h3>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">Papel</label>
              <select
                v-model="roleForm.papel"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              >
                <option v-for="role in roleOptions" :key="role" :value="role">
                  {{ role }}
                </option>
              </select>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">
                Contexto / Representação
              </label>
              <select
                v-model="roleForm.contexto"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              >
                <option v-for="ctx in contextOptions" :key="ctx" :value="ctx">
                  {{ ctx }}
                </option>
              </select>
            </div>

            <div>
              <label class="mb-1.5 block text-xs font-semibold text-ink">
                Vincular a Chapa Concorrente (opcional)
              </label>
              <select
                v-model="roleForm.chapaVinculada"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-3.5 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              >
                <option value="">Nenhuma chapa vinculada</option>
                <option v-for="chapa in store.chapasDisponiveis" :key="chapa" :value="chapa">
                  {{ chapa }}
                </option>
              </select>
            </div>

            <div
              v-if="hasConflict"
              role="alert"
              class="flex items-start gap-3 rounded-2xl border border-uepa-red bg-uepa-red-soft p-4 text-uepa-red"
            >
              <AlertTriangle class="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div class="space-y-1 text-xs">
                <p class="font-bold flex items-center gap-1.5">
                  <ShieldAlert class="h-3.5 w-3.5" aria-hidden="true" />
                  Conflito de interesse detectado
                </p>
                <p class="leading-relaxed">
                  Um usuário com papel de <strong>Presidente Eleito</strong> ou
                  <strong>Comissão/Comitê Eleitoral</strong> não pode ser vinculado a uma
                  <strong>Chapa</strong> ou <strong>Fiscal de Chapa</strong> concorrente.
                </p>
              </div>
            </div>

            <div class="flex justify-end gap-2 pt-2">
              <button
                type="button"
                @click="drawerUserId = null"
                class="rounded-full bg-canvas px-4 py-2 text-xs font-semibold text-muted hover:text-ink"
              >
                Fechar
              </button>
              <button
                type="submit"
                :disabled="hasConflict"
                class="rounded-full bg-uepa-blue px-5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Salvar Papel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
