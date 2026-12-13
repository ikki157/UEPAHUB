<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import gsap from 'gsap'
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckSquare,
  FileText,
  Users,
  Vote,
} from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()
const containerRef = ref(null)
let ctx = null

const formatNumber = (val) => new Intl.NumberFormat('pt-BR').format(val)

const cards = computed(() => [
  {
    key: 'eleicoes',
    label: 'Eleições Ativas',
    value: formatNumber(store.quickStats.eleicoesAtivas),
    icon: Vote,
    variant: 'default',
  },
  {
    key: 'chapas',
    label: 'Chapas Inscritas',
    value: formatNumber(store.quickStats.chapasInscritas),
    icon: Users,
    variant: 'default',
  },
  {
    key: 'votos',
    label: 'Votos Registrados',
    value: formatNumber(store.quickStats.votosRegistrados),
    icon: CheckSquare,
    variant: 'highlight',
    to: '/votacao',
  },
  {
    key: 'representacoes',
    label: 'Representações',
    value: formatNumber(store.quickStats.representacoes),
    icon: Building2,
    variant: 'default',
  },
  {
    key: 'recursos',
    label: 'Recursos Abertos',
    value: formatNumber(store.quickStats.recursosAbertos),
    icon: AlertCircle,
    variant: 'alert',
  },
  {
    key: 'atas',
    label: 'Atas Pendentes',
    value: formatNumber(store.quickStats.atasPendentes),
    icon: FileText,
    variant: 'default',
  },
])

onMounted(() => {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return
  }

  ctx = gsap.context(() => {
    gsap.from('.stat-card', {
      y: 14,
      opacity: 0,
      duration: 0.36,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    })
  }, containerRef.value)
})

onUnmounted(() => {
  if (ctx) {
    ctx.revert()
  }
})
</script>

<template>
  <section aria-label="Resumo Rápido" ref="containerRef" class="space-y-4">
    <h2 class="text-base font-semibold tracking-tight text-ink">Resumo Rápido</h2>

    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
      <article
        v-for="card in cards"
        :key="card.key"
        class="stat-card relative flex min-h-[152px] flex-col justify-between rounded-3xl bg-surface p-5 shadow-[0_8px_30px_rgb(30,34,53,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
        :class="card.variant === 'highlight' ? 'ring-1 ring-uepa-blue/15' : ''"
      >
        <div class="flex items-start justify-between gap-2">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-full"
            :class="{
              'bg-uepa-blue text-white': card.variant === 'highlight',
              'bg-uepa-red-soft text-uepa-red': card.variant === 'alert',
              'bg-uepa-blue-soft text-uepa-blue': card.variant === 'default',
            }"
          >
            <component :is="card.icon" class="h-5 w-5" aria-hidden="true" />
          </div>

          <RouterLink
            v-if="card.to"
            :to="card.to"
            aria-label="Abrir votação"
            class="flex h-8 w-8 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue transition-colors hover:bg-uepa-blue hover:text-white"
          >
            <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="pt-4">
          <p
            class="tabular-nums text-2xl font-bold tracking-tight"
            :class="card.variant === 'alert' ? 'text-uepa-red' : 'text-ink'"
          >
            {{ card.value }}
          </p>
          <p class="mt-1 text-xs font-medium text-muted">{{ card.label }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
