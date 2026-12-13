<script setup>
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  Building2,
  CalendarDays,
  CheckSquare,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Vote,
  X,
} from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const router = useRouter()
const store = useUepahubStore()

const navItems = [
  { to: '/dashboard', label: 'Painel Geral', icon: LayoutDashboard, exact: true },
  { to: '/representacoes', label: 'Representações', icon: Building2 },
  { to: '/eleicoes', label: 'Eleições', icon: Vote },
  { to: '/votacao', label: 'Votação', icon: CheckSquare },
  { to: '/calendario', label: 'Calendário', icon: CalendarDays },
  { to: '/atas', label: 'Atas', icon: FileText },
  { to: '/usuarios', label: 'Usuários', icon: Users },
  { to: '/configuracoes', label: 'Configurações', icon: Settings },
]

const userInitials = computed(() => {
  const parts = (store.usuarioAtual?.nome || 'MS').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
})

function sair() {
  store.logout()
  emit('close')
  router.push('/login')
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-30 bg-ink/30 backdrop-blur-[1px] lg:hidden print:hidden"
    @click="emit('close')"
  />

  <aside
    class="fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-line bg-surface transition-transform duration-200 lg:translate-x-0 print:hidden"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="flex items-start justify-between px-6 pt-7 pb-5">
      <RouterLink to="/" @click="emit('close')" class="inline-flex flex-col focus:outline-none">
        <span class="text-2xl font-bold tracking-tight">
          <span class="text-uepa-blue">UEPA</span><span class="text-uepa-red">HUB</span>
        </span>
        <span class="mt-0.5 text-xs font-medium text-muted">Portal Institucional</span>
      </RouterLink>

      <button
        type="button"
        @click="emit('close')"
        aria-label="Fechar menu"
        class="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-muted hover:text-ink lg:hidden"
      >
        <X class="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <nav aria-label="Navegação principal" class="flex-1 space-y-1.5 overflow-y-auto px-4 py-4">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        custom
        v-slot="{ href, navigate, isExactActive, isActive }"
      >
        <a
          :href="href"
          @click="
            (e) => {
              navigate(e)
              emit('close')
            }
          "
          class="group flex items-center gap-3 rounded-full px-3 py-2 text-sm transition-colors"
          :class="
            (item.exact ? isExactActive : isActive)
              ? 'bg-uepa-blue font-semibold text-white'
              : 'font-medium text-muted hover:bg-uepa-blue-soft hover:text-uepa-blue'
          "
        >
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors"
            :class="
              (item.exact ? isExactActive : isActive)
                ? 'bg-white text-uepa-blue'
                : 'bg-canvas text-muted group-hover:bg-white group-hover:text-uepa-blue'
            "
          >
            <component :is="item.icon" class="h-4 w-4" aria-hidden="true" />
          </span>
          <span class="truncate">{{ item.label }}</span>
        </a>
      </RouterLink>
    </nav>

    <div class="border-t border-line p-4">
      <div class="flex items-center gap-3 rounded-2xl bg-canvas px-3.5 py-3">
        <div class="relative shrink-0">
          <div
            class="flex h-10 w-10 items-center justify-center rounded-full bg-uepa-blue-soft text-sm font-bold text-uepa-blue"
          >
            {{ userInitials }}
          </div>
          <span
            aria-label="3 notificações não lidas"
            class="tabular-nums absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-uepa-red px-1 text-[10px] font-bold text-white ring-2 ring-white"
          >
            3
          </span>
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold text-ink">{{ store.usuarioAtual.nome }}</p>
          <p class="truncate text-xs text-muted">{{ store.usuarioAtual.papel }}</p>
        </div>
        <button
          type="button"
          @click="sair"
          aria-label="Sair da conta"
          title="Sair"
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-uepa-red-soft hover:text-uepa-red"
        >
          <LogOut class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  </aside>
</template>
