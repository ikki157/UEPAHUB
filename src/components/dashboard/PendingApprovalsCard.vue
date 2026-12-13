<script setup>
import { Check, CheckCircle2, X } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const store = useUepahubStore()

const tipoBadge = {
  chapa: { label: 'Chapa', classes: 'bg-uepa-blue-soft text-uepa-blue' },
  recurso: { label: 'Recurso', classes: 'bg-uepa-red-soft text-uepa-red' },
  usuario: { label: 'Usuário', classes: 'bg-canvas text-muted' },
}
</script>

<template>
  <section class="flex flex-col rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
    <header class="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 class="text-base font-semibold tracking-tight text-ink">Aprovações Pendentes</h2>
        <p class="mt-0.5 text-xs text-muted">Chapas, recursos e validações</p>
      </div>
      <span
        class="tabular-nums inline-flex h-7 min-w-[28px] items-center justify-center rounded-full bg-uepa-red-soft px-2.5 text-xs font-bold text-uepa-red"
      >
        {{ store.pendenciasAbertas.length }}
      </span>
    </header>

    <div v-if="store.pendenciasAbertas.length" class="flex-1 space-y-3">
      <div
        v-for="item in store.pendenciasAbertas"
        :key="item.id"
        class="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-canvas/70 px-4 py-3"
      >
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex items-center gap-2">
            <span
              class="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              :class="tipoBadge[item.tipo]?.classes"
            >
              {{ tipoBadge[item.tipo]?.label }}
            </span>
            <span class="text-[11px] text-muted">{{ item.solicitadoEm }}</span>
          </div>
          <p class="truncate text-sm font-semibold text-ink">{{ item.titulo }}</p>
          <p class="truncate text-xs text-muted">{{ item.origem }}</p>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            @click="store.aprovarPendencia(item.id)"
            class="inline-flex items-center gap-1 rounded-full bg-uepa-blue px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
          >
            <Check class="h-3.5 w-3.5" aria-hidden="true" />
            Aprovar
          </button>
          <button
            type="button"
            @click="store.recusarPendencia(item.id)"
            class="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-uepa-red-soft hover:text-uepa-red"
          >
            <X class="h-3.5 w-3.5" aria-hidden="true" />
            Recusar
          </button>
        </div>
      </div>
    </div>

    <div
      v-else
      class="flex flex-1 flex-col items-center justify-center rounded-2xl bg-canvas/60 px-6 py-10 text-center"
    >
      <CheckCircle2 class="mb-2 h-8 w-8 text-uepa-blue" aria-hidden="true" />
      <p class="text-sm font-semibold text-ink">Tudo em dia</p>
      <p class="mt-1 text-xs text-muted">Todas as solicitações foram analisadas.</p>
    </div>
  </section>
</template>
