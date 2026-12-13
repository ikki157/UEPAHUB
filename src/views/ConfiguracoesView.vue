<script setup>
import { ref } from 'vue'
import { Bell, Building2, CheckCircle2, Settings } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const unidadesUepa = [
  'Campus I · CCSE (Belém)',
  'Campus II · CCBS (Belém)',
  'Campus III · CEDF (Belém)',
  'Campus V · CCNT (Belém)',
  'Campus VIII · Marabá',
  'Campus XII · Santarém',
  'Colégio Aplicação UEPA',
]

const selectedUnidade = ref(unidadesUepa[0])
const savedFeedback = ref(false)

const notifications = ref([
  {
    id: 'notif-chapas',
    title: 'Novas inscrições de chapas e recursos',
    description: 'Alertar comissão e secretaria imediatamente ao protocolar documentos.',
    enabled: true,
  },
  {
    id: 'notif-votacao',
    title: 'Abertura e encerramento de urnas',
    description: 'Enviar lembrete institucional antes do início e fim do horário de votação.',
    enabled: true,
  },
  {
    id: 'notif-atas',
    title: 'Pendências de assinatura de atas',
    description: 'Notificar fiscais das chapas e órgão eleitoral sobre atas aguardando assinatura.',
    enabled: true,
  },
  {
    id: 'notif-usuarios',
    title: 'Autocadastros aguardando validação',
    description: 'Destacar novas solicitações de acesso na fila de aprovação de usuários.',
    enabled: false,
  },
])

function salvarPreferencias() {
  savedFeedback.value = true
  setTimeout(() => {
    savedFeedback.value = false
  }, 2500)
}
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Configurações</h1>
        <p class="mt-1 text-sm text-muted">
          Selecione a unidade UEPA, alterne o perfil institucional e ajuste notificações.
        </p>
      </div>

      <button
        type="button"
        @click="salvarPreferencias"
        class="rounded-full bg-uepa-blue px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
      >
        Salvar Preferências
      </button>
    </header>

    <div
      v-if="savedFeedback"
      class="flex items-center gap-2 rounded-3xl bg-uepa-blue-soft px-5 py-3.5 text-xs font-semibold text-uepa-blue"
    >
      <CheckCircle2 class="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Preferências salvas para {{ selectedUnidade }}.</span>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- Unidade e Tipo de Instituição -->
      <div class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-6 lg:col-span-5">
        <div class="flex items-center gap-2.5">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue">
            <Building2 class="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 class="text-base font-bold text-ink">Unidade & Perfil Institucional</h2>
            <p class="text-xs text-muted">Parâmetros globais de exibição e encaminhamento</p>
          </div>
        </div>

        <div class="space-y-2">
          <label for="unidade-uepa" class="block text-xs font-semibold text-ink">
            Campus / Unidade UEPA
          </label>
          <select
            id="unidade-uepa"
            v-model="selectedUnidade"
            class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-2.5 text-sm text-ink focus:border-uepa-blue focus:outline-none"
          >
            <option v-for="unidade in unidadesUepa" :key="unidade" :value="unidade">
              {{ unidade }}
            </option>
          </select>
        </div>

        <div class="space-y-2.5">
          <span class="block text-xs font-semibold text-ink">
            Tipo de Instituição (Simulação de Ambiente)
          </span>
          <div
            role="group"
            aria-label="Selecionar tipo de instituição"
            class="inline-flex w-full rounded-full bg-canvas p-1"
          >
            <button
              type="button"
              @click="store.setInstituicaoTipo('universidade')"
              class="flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
              :class="
                store.instituicaoTipo === 'universidade'
                  ? 'bg-uepa-blue text-white'
                  : 'text-muted hover:text-ink'
              "
            >
              Universidade
            </button>
            <button
              type="button"
              @click="store.setInstituicaoTipo('colegio')"
              class="flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors"
              :class="
                store.instituicaoTipo === 'colegio'
                  ? 'bg-uepa-blue text-white'
                  : 'text-muted hover:text-ink'
              "
            >
              Colégio
            </button>
          </div>
          <p class="text-xs leading-relaxed text-muted">
            {{
              store.instituicaoTipo === 'universidade'
                ? 'Modo Universidade ativo: atas são encaminhadas a órgãos jurídicos e colegiados superiores (PROJUR / CONSUN).'
                : 'Modo Colégio ativo: habilita fluxos de Grêmio e encaminhamento de atas para validação escolar configurável.'
            }}
          </p>
        </div>
      </div>

      <!-- Preferências de Notificação -->
      <div class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] space-y-5 lg:col-span-7">
        <div class="flex items-center gap-2.5">
          <div class="flex h-10 w-10 items-center justify-center rounded-full bg-uepa-red-soft text-uepa-red">
            <Bell class="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 class="text-base font-bold text-ink">Notificações e Alertas</h2>
            <p class="text-xs text-muted">Controle os avisos enviados aos envolvidos nos pleitos</p>
          </div>
        </div>

        <div class="space-y-3">
          <div
            v-for="item in notifications"
            :key="item.id"
            class="flex items-center justify-between gap-4 rounded-2xl bg-canvas/70 px-4 py-3.5"
          >
            <div class="min-w-0">
              <p class="text-sm font-semibold text-ink">{{ item.title }}</p>
              <p class="mt-0.5 text-xs text-muted">{{ item.description }}</p>
            </div>

            <button
              type="button"
              role="switch"
              :aria-checked="item.enabled"
              :aria-label="item.title"
              @click="item.enabled = !item.enabled"
              class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors"
              :class="item.enabled ? 'bg-uepa-blue' : 'bg-line'"
            >
              <span
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                :class="item.enabled ? 'translate-x-6' : 'translate-x-1'"
              />
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 rounded-2xl bg-canvas/50 px-4 py-3 text-xs text-muted">
          <Settings class="h-4 w-4 shrink-0 text-uepa-blue" aria-hidden="true" />
          <span>As alterações aplicam-se imediatamente à sessão atual no UEPAHUB.</span>
        </div>
      </div>
    </div>
  </section>
</template>
