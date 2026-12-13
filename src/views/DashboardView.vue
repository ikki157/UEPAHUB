<script setup>
import { useUepahubStore } from '@/stores/uepahub'
import QuickStatsRow from '@/components/dashboard/QuickStatsRow.vue'
import VotingStatsChart from '@/components/dashboard/VotingStatsChart.vue'
import PendingApprovalsCard from '@/components/dashboard/PendingApprovalsCard.vue'
import ManageElectionsTable from '@/components/dashboard/ManageElectionsTable.vue'

const store = useUepahubStore()
</script>

<template>
  <div class="space-y-7">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-ink">Painel Geral</h1>
        <p class="mt-1 text-sm text-muted">
          Gestão integrada de representações, eleições e votações da UEPA.
        </p>
      </div>

      <div
        role="group"
        aria-label="Tipo de instituição"
        class="inline-flex items-center gap-1 rounded-full bg-surface p-1 shadow-[0_8px_30px_rgb(30,34,53,0.04)]"
      >
        <button
          type="button"
          @click="store.setInstituicaoTipo('universidade')"
          class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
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
          class="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors"
          :class="
            store.instituicaoTipo === 'colegio'
              ? 'bg-uepa-blue text-white'
              : 'text-muted hover:text-ink'
          "
        >
          Colégio
        </button>
      </div>
    </header>

    <QuickStatsRow />

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <VotingStatsChart class="xl:col-span-7" />
      <PendingApprovalsCard class="xl:col-span-5" />
    </div>

    <ManageElectionsTable />
  </div>
</template>
