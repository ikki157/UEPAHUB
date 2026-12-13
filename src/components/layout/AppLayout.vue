<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import gsap from 'gsap'
import AppSidebar from '@/components/layout/AppSidebar.vue'

const sidebarOpen = ref(false)

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function onEnter(el, done) {
  if (prefersReducedMotion()) {
    done()
    return
  }

  gsap.fromTo(
    el,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: 0.28,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
      onComplete: done,
    }
  )
}

function onLeave(el, done) {
  if (prefersReducedMotion()) {
    done()
    return
  }

  gsap.to(el, {
    opacity: 0,
    y: -8,
    duration: 0.16,
    ease: 'power2.in',
    onComplete: done,
  })
}
</script>

<template>
  <div class="min-h-screen bg-canvas text-ink print:bg-white">
    <AppSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <header
      class="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden print:hidden"
    >
      <RouterLink to="/" class="inline-flex items-baseline text-xl font-bold tracking-tight">
        <span class="text-uepa-blue">UEPA</span><span class="text-uepa-red">HUB</span>
      </RouterLink>

      <button
        type="button"
        @click="sidebarOpen = true"
        aria-label="Abrir navegação"
        class="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink hover:bg-uepa-blue-soft hover:text-uepa-blue"
      >
        <Menu class="h-5 w-5" aria-hidden="true" />
      </button>
    </header>

    <main class="min-h-screen overflow-x-hidden lg:pl-[260px] print:pl-0">
      <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:max-w-none print:p-0">
        <RouterView v-slot="{ Component, route }">
          <Transition mode="out-in" :css="false" @enter="onEnter" @leave="onLeave">
            <component :is="Component" :key="route.fullPath" />
          </Transition>
        </RouterView>
      </div>
    </main>
  </div>
</template>
