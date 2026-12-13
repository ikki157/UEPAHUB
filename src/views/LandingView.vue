<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckSquare,
  Compass,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Vote,
} from 'lucide-vue-next'

gsap.registerPlugin(ScrollTrigger)

const pageRef = ref(null)
const parallaxBgRef = ref(null)
let mm = null

const representations = [
  { label: 'Centro Acadêmico (CA)', icon: Landmark },
  { label: 'Diretório Acadêmico (DA)', icon: Building2 },
  { label: 'Atlética', icon: Trophy },
  { label: 'Grêmio Estudantil', icon: Award },
  { label: 'Líderes de Turma', icon: Users },
  { label: 'Clubes de Estudo', icon: BookOpen },
]

const pillars = [
  {
    title: 'Estrutura & Permissões',
    description: 'Autocadastro de usuários com controle institucional e gestão de cargos.',
    icon: ShieldCheck,
  },
  {
    title: 'Eleições & Estatuto',
    description: 'Comissão/Comitê, inscrição de chapas, homologação parcial e recursos.',
    icon: Vote,
  },
  {
    title: 'Votação Web Híbrida',
    description: 'Pleito presencial e online com auditoria, fiscais e checagem de quórum.',
    icon: CheckSquare,
  },
  {
    title: 'Calendário & Atas',
    description: 'Debates, prazos eleitorais e encaminhamento oficial para validação.',
    icon: CalendarDays,
  },
]

onMounted(() => {
  mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ctx = gsap.context(() => {
      if (parallaxBgRef.value && pageRef.value) {
        gsap.fromTo(
          parallaxBgRef.value,
          { yPercent: -20 },
          {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.value,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.4,
            },
          }
        )
      }

      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })

      gsap.utils.toArray('.scroll-reveal').forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, pageRef.value)

    return () => ctx.revert()
  })
})

onUnmounted(() => {
  if (mm) {
    mm.revert()
  }
})
</script>

<template>
  <div ref="pageRef" class="relative isolate min-h-screen overflow-x-clip text-ink">
    <!-- Camada de Parallax de Página Inteira -->
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F4F6FA]"
    >
      <div
        ref="parallaxBgRef"
        class="absolute inset-x-0 -top-[20vh] h-[140vh] will-change-transform"
      >
        <svg
          class="h-full w-full blur-2xl"
          viewBox="0 0 1440 1600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse cx="240" cy="260" rx="340" ry="260" fill="#2D3688" fill-opacity="0.22" />
          <ellipse cx="1180" cy="420" rx="300" ry="240" fill="#E30613" fill-opacity="0.16" />
          <ellipse cx="980" cy="960" rx="380" ry="280" fill="#2D3688" fill-opacity="0.20" />
          <ellipse cx="320" cy="1300" rx="320" ry="240" fill="#E30613" fill-opacity="0.14" />
        </svg>

        <svg
          class="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 1600"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-120 260C240 140 520 380 880 240C1160 130 1340 220 1560 160"
            stroke="#2D3688"
            stroke-opacity="0.10"
            stroke-width="2"
          />
          <path
            d="M-100 620C280 740 620 480 980 620C1240 720 1380 600 1560 660"
            stroke="#E30613"
            stroke-opacity="0.10"
            stroke-width="2"
          />
          <path
            d="M-120 1020C220 900 580 1160 940 1000C1220 880 1380 980 1560 920"
            stroke="#2D3688"
            stroke-opacity="0.10"
            stroke-width="2"
          />
          <path
            d="M-100 1360C300 1460 640 1240 1020 1360C1260 1435 1400 1340 1560 1380"
            stroke="#E30613"
            stroke-opacity="0.10"
            stroke-width="2"
          />
          <circle cx="1160" cy="240" r="190" stroke="#2D3688" stroke-opacity="0.10" stroke-width="1.5" />
          <circle cx="280" cy="840" r="240" stroke="#2D3688" stroke-opacity="0.10" stroke-width="1.5" />
          <circle cx="1080" cy="1260" r="210" stroke="#E30613" stroke-opacity="0.10" stroke-width="1.5" />
        </svg>

        <div
          class="absolute inset-0 bg-cover bg-center opacity-20"
          style="background-image: url('/images/uepahub-parallax-bg.webp')"
        />
      </div>
    </div>

    <div class="relative z-10">
      <!-- Bloco 1: Hero (#F4F6FA translúcido com base arredondada) -->
      <section
        class="rounded-b-[40px] bg-[#F4F6FA]/65 px-4 pt-6 pb-20 backdrop-blur-[2px] sm:px-8 sm:pb-24"
      >
        <div class="mx-auto max-w-6xl">
          <!-- Top Bar Minimalista -->
          <header class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex flex-wrap items-center gap-3 sm:gap-4">
              <RouterLink to="/" class="text-xl font-bold tracking-tight focus:outline-none">
                <span class="text-uepa-blue">UEPA</span><span class="text-uepa-red">HUB</span>
              </RouterLink>

              <div class="flex items-center gap-2">
                <RouterLink
                  to="/login?mode=signup"
                  class="rounded-full bg-surface px-4 py-1.5 text-xs font-semibold text-ink shadow-sm transition-colors hover:bg-uepa-blue-soft hover:text-uepa-blue"
                >
                  Criar Conta
                </RouterLink>
                <RouterLink
                  to="/login"
                  class="rounded-full bg-surface px-4 py-1.5 text-xs font-semibold text-uepa-blue shadow-sm transition-colors hover:bg-uepa-blue hover:text-white"
                >
                  Entrar
                </RouterLink>
              </div>
            </div>

            <nav
              aria-label="Seções da página"
              class="hidden items-center gap-2 text-xs font-medium text-muted md:flex"
            >
              <a href="#representacoes" class="transition-colors hover:text-uepa-blue">
                Representações
              </a>
              <span aria-hidden="true" class="text-line">/</span>
              <a href="#processo-eleitoral" class="transition-colors hover:text-uepa-blue">
                Processo Eleitoral
              </a>
              <span aria-hidden="true" class="text-line">/</span>
              <a href="#calendario-atas" class="transition-colors hover:text-uepa-blue">
                Calendário
              </a>
            </nav>
          </header>

          <!-- Conteúdo Central do Hero -->
          <div class="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
            <div class="hero-reveal relative inline-flex items-center justify-center">
              <div
                class="flex h-16 w-16 items-center justify-center rounded-full bg-surface text-uepa-blue shadow-[0_8px_30px_rgb(30,34,53,0.06)]"
              >
                <GraduationCap class="h-7 w-7" aria-hidden="true" />
              </div>
            </div>

            <h1
              class="hero-reveal mt-8 text-3xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl"
            >
              <span class="block">Centralizando a gestão das</span>
              <span
                class="mt-1 block bg-gradient-to-r from-muted to-muted/75 bg-clip-text text-transparent"
              >
                representações estudantis.
              </span>
            </h1>

            <p class="hero-reveal mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Plataforma institucional da UEPA para estruturar entidades, conduzir pleitos
              estatutários, registrar votos híbridos e encaminhar atas oficiais.
            </p>

            <div class="hero-reveal mt-9 flex justify-center">
              <RouterLink
                to="/login"
                class="inline-flex items-center gap-2 rounded-full bg-uepa-blue px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(45,54,136,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>Acessar Sistema</span>
                <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

    <!-- Bloco 2: Faixa de Representações Suportadas (#FFFFFF translúcido) -->
    <section
      id="representacoes"
      class="rounded-b-[40px] bg-white/70 px-4 py-12 backdrop-blur-[2px] sm:px-8 sm:py-14"
    >
      <div class="scroll-reveal mx-auto max-w-6xl">
        <div class="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          <div
            v-for="rep in representations"
            :key="rep.label"
            class="group flex flex-col items-center gap-2.5 text-center text-muted transition-colors hover:text-uepa-blue"
          >
            <div
              class="flex h-11 w-11 items-center justify-center rounded-full bg-canvas transition-colors group-hover:bg-uepa-blue-soft"
            >
              <component :is="rep.icon" class="h-5 w-5" aria-hidden="true" />
            </div>
            <span class="text-xs font-semibold leading-snug">{{ rep.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Bloco 3: Pilares Principais (#F4F6FA translúcido) -->
    <section
      id="processo-eleitoral"
      class="bg-[#F4F6FA]/65 px-4 py-20 backdrop-blur-[2px] sm:px-8 sm:py-24"
    >
      <div class="scroll-reveal mx-auto max-w-6xl">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-2xl font-bold leading-snug tracking-tight text-ink sm:text-4xl">
            <span class="block">Do registro das chapas à</span>
            <span class="block text-muted">validação da ata oficial.</span>
          </h2>
        </div>

        <!-- Linha divisória com selo inclinado -->
        <div class="relative my-12 flex items-center justify-center">
          <div class="h-px w-full bg-line" aria-hidden="true" />
          <span
            class="absolute rounded-full bg-surface px-5 py-1.5 text-xs font-semibold text-uepa-blue shadow-[0_6px_20px_rgb(30,34,53,0.05)]"
          >
            Funcionalidades
          </span>
        </div>

        <div id="calendario-atas" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="pillar in pillars"
            :key="pillar.title"
            class="rounded-3xl bg-surface p-6 shadow-[0_8px_30px_rgb(30,34,53,0.04)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div
              class="flex h-11 w-11 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue"
            >
              <component :is="pillar.icon" class="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 class="mt-5 text-base font-bold text-ink">{{ pillar.title }}</h3>
            <p class="mt-2 text-xs leading-relaxed text-muted">
              {{ pillar.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bloco 4: CTA Final & Rodapé Minimalista (#FFFFFF translúcido com topo arredondado) -->
    <footer class="rounded-t-[40px] bg-white/70 px-4 pt-16 pb-10 backdrop-blur-[2px] sm:px-8">
        <div class="scroll-reveal mx-auto max-w-4xl text-center">
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-uepa-blue-soft text-uepa-blue"
          >
            <Compass class="h-6 w-6" aria-hidden="true" />
          </div>

          <h2 class="mt-6 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Pronto para organizar sua representação?
          </h2>
          <p class="mx-auto mt-3 max-w-lg text-sm text-muted">
            Acesse com sua conta institucional ou solicite liberação de acesso para sua unidade da
            UEPA.
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <RouterLink
              to="/login"
              class="rounded-full bg-uepa-blue px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              Fazer Login
            </RouterLink>
            <RouterLink
              to="/login?mode=signup"
              class="rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-uepa-blue hover:text-uepa-blue"
            >
              Solicitar Cadastro
            </RouterLink>
          </div>
        </div>

        <div
          class="mx-auto mt-16 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted"
        >
          <p class="flex items-center gap-1.5">
            <Sparkles class="h-3.5 w-3.5 text-uepa-red" aria-hidden="true" />
            <span>© 2026 UEPAHUB — Gestão de Representação Estudantil</span>
          </p>

          <div class="flex flex-wrap items-center gap-5">
            <a href="#representacoes" class="transition-colors hover:text-uepa-blue">
              Representações
            </a>
            <a href="#processo-eleitoral" class="transition-colors hover:text-uepa-blue">
              Funcionalidades
            </a>
            <RouterLink to="/login" class="transition-colors hover:text-uepa-blue">
              Portal
            </RouterLink>
          </div>
        </div>
      </footer>
    </div>
  </div>
</template>
