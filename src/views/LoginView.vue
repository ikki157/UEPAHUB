<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { ArrowLeft, CheckCircle2, Info, ShieldCheck } from 'lucide-vue-next'
import { useUepahubStore } from '@/stores/uepahub'

const route = useRoute()
const router = useRouter()
const store = useUepahubStore()

const mode = ref(route.query.mode === 'signup' ? 'signup' : 'login')

const loginForm = ref({
  email: '',
  senha: '',
})

const signupForm = ref({
  nome: '',
  email: '',
  tipoInstituicao: 'universidade',
})

const signupSubmitted = ref(false)

watch(
  () => route.query.mode,
  (newMode) => {
    mode.value = newMode === 'signup' ? 'signup' : 'login'
    signupSubmitted.value = false
  }
)

function handleLogin() {
  if (!loginForm.value.email.trim()) return
  store.login({
    email: loginForm.value.email.trim(),
    papel: 'Acesso Institucional',
  })
  router.push('/dashboard')
}

function handleDemoAdmin() {
  store.login({
    nome: 'Maria Silva',
    email: 'maria.silva@uepa.br',
    papel: 'Administrador Institucional',
  })
  router.push('/dashboard')
}

function handleSignup() {
  if (!signupForm.value.nome.trim() || !signupForm.value.email.trim()) return
  store.solicitarCadastro({
    nome: signupForm.value.nome,
    email: signupForm.value.email,
    tipoInstituicao: signupForm.value.tipoInstituicao,
  })
  signupSubmitted.value = true
  signupForm.value = {
    nome: '',
    email: '',
    tipoInstituicao: signupForm.value.tipoInstituicao,
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10 text-ink">
    <div class="w-full max-w-md space-y-6">
      <div class="flex items-center justify-between">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-uepa-blue"
        >
          <ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
          <span>Voltar ao início</span>
        </RouterLink>

        <RouterLink to="/" class="text-xl font-bold tracking-tight">
          <span class="text-uepa-blue">UEPA</span><span class="text-uepa-red">HUB</span>
        </RouterLink>
      </div>

      <div class="rounded-[32px] bg-surface p-6 sm:p-8 shadow-[0_12px_40px_rgb(30,34,53,0.06)]">
        <!-- Pill Toggle Entrar | Criar Conta -->
        <div class="mb-6 inline-flex w-full rounded-full bg-canvas p-1">
          <button
            type="button"
            @click="mode = 'login'; signupSubmitted = false"
            class="flex-1 rounded-full py-2 text-xs font-semibold transition-colors"
            :class="mode === 'login' ? 'bg-uepa-blue text-white' : 'text-muted hover:text-ink'"
          >
            Entrar
          </button>
          <button
            type="button"
            @click="mode = 'signup'; signupSubmitted = false"
            class="flex-1 rounded-full py-2 text-xs font-semibold transition-colors"
            :class="mode === 'signup' ? 'bg-uepa-blue text-white' : 'text-muted hover:text-ink'"
          >
            Criar Conta
          </button>
        </div>

        <!-- Modo Entrar -->
        <div v-if="mode === 'login'" class="space-y-5">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-ink">Acesse sua conta</h1>
            <p class="mt-1 text-xs text-muted">
              Entre com seu e-mail institucional UEPA para acessar o painel.
            </p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label for="login-email" class="mb-1.5 block text-xs font-semibold text-ink">
                E-mail Institucional
              </label>
              <input
                id="login-email"
                v-model="loginForm.email"
                type="email"
                required
                placeholder="nome@uepa.br"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-3 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>

            <div>
              <label for="login-senha" class="mb-1.5 block text-xs font-semibold text-ink">
                Senha
              </label>
              <input
                id="login-senha"
                v-model="loginForm.senha"
                type="password"
                required
                placeholder="••••••••"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-3 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>

            <button
              type="submit"
              class="w-full rounded-full bg-uepa-blue py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              Entrar no UEPAHUB
            </button>
          </form>

          <div class="relative flex items-center justify-center py-1">
            <div class="h-px w-full bg-line" aria-hidden="true" />
            <span class="absolute bg-surface px-3 text-[11px] font-medium text-muted">ou</span>
          </div>

          <button
            type="button"
            @click="handleDemoAdmin"
            class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-canvas/50 px-4 py-2.5 text-xs font-semibold text-uepa-blue transition-colors hover:bg-uepa-blue-soft"
          >
            <ShieldCheck class="h-4 w-4" aria-hidden="true" />
            Entrar como Administrador Institucional
          </button>
        </div>

        <!-- Modo Criar Conta -->
        <div v-else class="space-y-5">
          <div>
            <h1 class="text-xl font-bold tracking-tight text-ink">Solicitar cadastro</h1>
            <p class="mt-1 text-xs text-muted">
              Preencha seus dados institucionais para solicitar acesso ao portal.
            </p>
          </div>

          <div
            v-if="signupSubmitted"
            class="space-y-4 rounded-2xl bg-uepa-blue-soft p-5 text-center"
          >
            <CheckCircle2 class="mx-auto h-8 w-8 text-uepa-blue" aria-hidden="true" />
            <div class="space-y-1">
              <p class="text-sm font-bold text-uepa-blue">Solicitação registrada</p>
              <p class="text-xs leading-relaxed text-ink">
                Sua conta foi criada e aguarda liberação de permissões na fila da instituição.
              </p>
            </div>
            <button
              type="button"
              @click="mode = 'login'; signupSubmitted = false"
              class="rounded-full bg-uepa-blue px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
            >
              Ir para Login
            </button>
          </div>

          <form v-else @submit.prevent="handleSignup" class="space-y-4">
            <div>
              <label for="signup-nome" class="mb-1.5 block text-xs font-semibold text-ink">
                Nome Completo
              </label>
              <input
                id="signup-nome"
                v-model="signupForm.nome"
                type="text"
                required
                placeholder="Seu nome completo"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-3 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>

            <div>
              <label for="signup-email" class="mb-1.5 block text-xs font-semibold text-ink">
                E-mail Institucional
              </label>
              <input
                id="signup-email"
                v-model="signupForm.email"
                type="email"
                required
                placeholder="nome@aluno.uepa.br"
                class="w-full rounded-2xl border border-line bg-canvas/50 px-4 py-3 text-sm text-ink focus:border-uepa-blue focus:outline-none"
              />
            </div>

            <div class="space-y-1.5">
              <span class="block text-xs font-semibold text-ink">Tipo de Instituição</span>
              <div class="inline-flex w-full rounded-full bg-canvas p-1">
                <button
                  type="button"
                  @click="signupForm.tipoInstituicao = 'universidade'"
                  class="flex-1 rounded-full py-2 text-xs font-semibold transition-colors"
                  :class="
                    signupForm.tipoInstituicao === 'universidade'
                      ? 'bg-uepa-blue text-white'
                      : 'text-muted hover:text-ink'
                  "
                >
                  Universidade
                </button>
                <button
                  type="button"
                  @click="signupForm.tipoInstituicao = 'colegio'"
                  class="flex-1 rounded-full py-2 text-xs font-semibold transition-colors"
                  :class="
                    signupForm.tipoInstituicao === 'colegio'
                      ? 'bg-uepa-blue text-white'
                      : 'text-muted hover:text-ink'
                  "
                >
                  Colégio
                </button>
              </div>
            </div>

            <div
              class="flex items-start gap-2.5 rounded-2xl bg-uepa-blue-soft p-3.5 text-xs text-uepa-blue"
            >
              <Info class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p class="leading-relaxed">
                Sua conta será criada e ficará pendente de liberação de permissões pela
                instituição.
              </p>
            </div>

            <button
              type="submit"
              class="w-full rounded-full bg-uepa-blue py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              Criar Conta Institucional
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
