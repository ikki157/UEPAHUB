<script setup>
import { computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js'
import { useUepahubStore } from '@/stores/uepahub'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const store = useUepahubStore()

const chartData = computed(() => ({
  labels: store.votingStats.labels,
  datasets: [
    {
      label: 'Presencial',
      data: store.votingStats.presencial,
      backgroundColor: '#2D3688',
      borderRadius: 999,
      borderSkipped: false,
      barThickness: 14,
    },
    {
      label: 'Online',
      data: store.votingStats.online,
      backgroundColor: '#E30613',
      borderRadius: 999,
      borderSkipped: false,
      barThickness: 14,
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#1E2235',
      titleColor: '#FFFFFF',
      bodyColor: '#E8ECF4',
      cornerRadius: 16,
      padding: 12,
      displayColors: true,
      boxPadding: 5,
      usePointStyle: true,
      callbacks: {
        label(ctx) {
          const val = new Intl.NumberFormat('pt-BR').format(ctx.parsed.y)
          return ` ${ctx.dataset.label}: ${val} votos`
        },
      },
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      border: {
        display: false,
      },
      ticks: {
        color: '#64748B',
        font: {
          family: '"Plus Jakarta Sans", sans-serif',
          size: 12,
          weight: '500',
        },
      },
    },
    y: {
      beginAtZero: true,
      border: {
        display: false,
      },
      grid: {
        color: '#E8ECF4',
      },
      ticks: {
        color: '#64748B',
        maxTicksLimit: 5,
        font: {
          family: '"Plus Jakarta Sans", sans-serif',
          size: 12,
        },
        callback(value) {
          return new Intl.NumberFormat('pt-BR').format(value)
        },
      },
    },
  },
}
</script>

<template>
  <section class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)]">
    <header class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="text-base font-semibold tracking-tight text-ink">Estatísticas de Votação</h2>
        <p class="mt-0.5 text-xs text-muted">Presencial vs. Online</p>
      </div>

      <div class="flex items-center gap-2">
        <span
          class="inline-flex items-center gap-2 rounded-full bg-uepa-blue-soft px-3.5 py-1.5 text-xs font-semibold text-uepa-blue"
        >
          <span class="h-2 w-2 rounded-full bg-uepa-blue" />
          Presencial
        </span>
        <span
          class="inline-flex items-center gap-2 rounded-full bg-uepa-red-soft px-3.5 py-1.5 text-xs font-semibold text-uepa-red"
        >
          <span class="h-2 w-2 rounded-full bg-uepa-red" />
          Online
        </span>
      </div>
    </header>

    <div class="h-[260px]">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </section>
</template>
