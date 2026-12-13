import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useUepahubStore = defineStore('uepahub', () => {
  const instituicaoTipo = ref('universidade')
  const autenticado = ref(false)
  const usuarioAtual = ref({
    nome: 'Maria Silva',
    email: 'maria.silva@uepa.br',
    papel: 'Secretaria Geral',
  })

  const representacoes = ref([
    {
      id: 'rep-1',
      nome: 'CA de Engenharia de Software',
      tipo: 'CA',
      instituicaoTipo: 'universidade',
      campus: 'Campus I · CCSE',
      membros: 14,
      ativa: true,
      possuiEquipe: true,
      temPresidenteEleito: true,
      presidenteNome: 'Rafael Souza',
      cargos: [
        { titulo: 'Presidência', titular: 'Rafael Souza' },
        { titulo: 'Secretaria Geral', titular: 'Camila Rocha' },
        { titulo: 'Tesouraria', titular: 'Bruno Lima' },
      ],
    },
    {
      id: 'rep-2',
      nome: 'DA de Ciências Naturais',
      tipo: 'DA',
      instituicaoTipo: 'universidade',
      campus: 'Campus II · CCNT',
      membros: 18,
      ativa: true,
      possuiEquipe: true,
      temPresidenteEleito: true,
      presidenteNome: 'Juliana Costa',
      cargos: [
        { titulo: 'Presidência', titular: 'Juliana Costa' },
        { titulo: 'Coordenação Acadêmica', titular: 'Pedro Alves' },
      ],
    },
    {
      id: 'rep-3',
      nome: 'Atlética Tucunaré UEPA',
      tipo: 'Atlética',
      instituicaoTipo: 'universidade',
      campus: 'Campus III · CEDF',
      membros: 26,
      ativa: true,
      possuiEquipe: true,
      temPresidenteEleito: false,
      presidenteNome: null,
      cargos: [
        { titulo: 'Diretoria de Esportes', titular: 'Thiago Mendes' },
        { titulo: 'Diretoria Financeira', titular: 'Amanda Reis' },
      ],
    },
    {
      id: 'rep-4',
      nome: 'Líderes de Turma · Ensino Médio',
      tipo: 'Líderes de Turma',
      instituicaoTipo: 'colegio',
      campus: 'Colégio Aplicação',
      membros: 32,
      ativa: true,
      possuiEquipe: true,
      temPresidenteEleito: false,
      presidenteNome: null,
      cargos: [
        { titulo: 'Representante 3º Ano A', titular: 'Beatriz Nunes' },
        { titulo: 'Representante 2º Ano B', titular: 'Gabriel Dias' },
      ],
    },
    {
      id: 'rep-5',
      nome: 'Clube de Robótica e Inovação',
      tipo: 'Clubes',
      instituicaoTipo: 'universidade',
      campus: 'Campus II · CCNT',
      membros: 21,
      ativa: true,
      possuiEquipe: false,
      temPresidenteEleito: false,
      presidenteNome: null,
      cargos: [
        { titulo: 'Coordenação Técnica', titular: '' },
        { titulo: 'Comunicação', titular: '' },
      ],
    },
    {
      id: 'rep-6',
      nome: 'Grêmio Estudantil UEPA',
      tipo: 'Grêmio',
      instituicaoTipo: 'colegio',
      campus: 'Colégio Aplicação',
      membros: 8,
      ativa: true,
      possuiEquipe: false,
      temPresidenteEleito: false,
      presidenteNome: null,
      cargos: [
        { titulo: 'Coordenação Geral', titular: '' },
        { titulo: 'Secretaria', titular: '' },
      ],
    },
  ])

  const chapasDisponiveis = ref([
    'Chapa InovaSoft',
    'Chapa Renova UEPA',
    'Chapa Força Tucunaré',
  ])

  const usuarios = ref([
    {
      id: 'usr-1',
      nome: 'Lucas Moraes',
      email: 'lucas.moraes@aluno.uepa.br',
      matricula: '202601428',
      campus: 'Colégio Aplicação',
      solicitadoEm: 'Há 20 min',
      status: 'pendente',
      papeis: [],
    },
    {
      id: 'usr-2',
      nome: 'Fernanda Tavares',
      email: 'fernanda.tavares@uepa.br',
      matricula: '202409811',
      campus: 'Campus I · CCSE',
      solicitadoEm: 'Há 1 hora',
      status: 'pendente',
      papeis: [],
    },
    {
      id: 'usr-3',
      nome: 'Matheus Farias',
      email: 'matheus.farias@aluno.uepa.br',
      matricula: '202511204',
      campus: 'Campus II · CCNT',
      solicitadoEm: 'Ontem',
      status: 'pendente',
      papeis: [],
    },
    {
      id: 'usr-4',
      nome: 'Maria Silva',
      email: 'maria.silva@uepa.br',
      matricula: '1002489',
      campus: 'Reitoria · Campus I',
      status: 'ativo',
      papeis: [
        { contexto: 'Institucional (Geral)', papel: 'Instituição', chapaVinculada: '' },
      ],
    },
    {
      id: 'usr-5',
      nome: 'Rafael Souza',
      email: 'rafael.souza@aluno.uepa.br',
      matricula: '202304512',
      campus: 'Campus I · CCSE',
      status: 'ativo',
      papeis: [
        {
          contexto: 'CA de Engenharia de Software',
          papel: 'Presidente Eleito',
          chapaVinculada: '',
        },
      ],
    },
    {
      id: 'usr-6',
      nome: 'Carla Monteiro',
      email: 'carla.monteiro@uepa.br',
      matricula: '202203190',
      campus: 'Campus II · CCNT',
      status: 'ativo',
      papeis: [
        {
          contexto: 'DA de Ciências Naturais',
          papel: 'Comissão/Comitê Eleitoral',
          chapaVinculada: '',
        },
      ],
    },
    {
      id: 'usr-7',
      nome: 'Diego Barbosa',
      email: 'diego.barbosa@aluno.uepa.br',
      matricula: '202407715',
      campus: 'Campus I · CCSE',
      status: 'ativo',
      papeis: [
        {
          contexto: 'CA de Engenharia de Software',
          papel: 'Chapa',
          chapaVinculada: 'Chapa InovaSoft',
        },
        {
          contexto: 'Campus I · CCSE',
          papel: 'Fiscal de Chapa',
          chapaVinculada: 'Chapa InovaSoft',
        },
      ],
    },
    {
      id: 'usr-8',
      nome: 'Beatriz Nunes',
      email: 'beatriz.nunes@aluno.uepa.br',
      matricula: '202506321',
      campus: 'Colégio Aplicação',
      status: 'ativo',
      papeis: [
        {
          contexto: 'Líderes de Turma · Ensino Médio',
          papel: 'Eleitor',
          chapaVinculada: '',
        },
      ],
    },
  ])

  const eleicoes = ref([
    {
      id: 'el-1',
      titulo: 'Gestão CA Engenharia de Software 2027',
      representacaoNome: 'CA de Engenharia de Software',
      tipoRepresentacao: 'CA',
      campus: 'Campus I · CCSE',
      modalidade: 'Online',
      status: 'Em Votação',
      chapasCount: 3,
      votosRegistrados: 642,
      eleitoresAptos: 890,
      quorumMinimo: 50,
      prazos: {
        inscricaoFim: '02/12/2026',
        votacaoInicio: '10/12/2026',
        votacaoFim: '15/12/2026',
        recursoFim: '18/12/2026',
      },
    },
    {
      id: 'el-2',
      titulo: 'Diretoria Executiva · Atlética Tucunaré',
      representacaoNome: 'Atlética Tucunaré UEPA',
      tipoRepresentacao: 'Atlética',
      campus: 'Campus III · CEDF',
      modalidade: 'Híbrida',
      status: 'Em Votação',
      chapasCount: 2,
      votosRegistrados: 518,
      eleitoresAptos: 760,
      quorumMinimo: 40,
      prazos: {
        inscricaoFim: '04/12/2026',
        votacaoInicio: '11/12/2026',
        votacaoFim: '16/12/2026',
        recursoFim: '19/12/2026',
      },
    },
    {
      id: 'el-3',
      titulo: 'Comissão de Líderes de Turma · 2027',
      representacaoNome: 'Líderes de Turma · Ensino Médio',
      tipoRepresentacao: 'Líderes de Turma',
      campus: 'Colégio Aplicação',
      modalidade: 'Presencial',
      status: 'Inscrições',
      chapasCount: 4,
      votosRegistrados: 0,
      eleitoresAptos: 540,
      quorumMinimo: 60,
      prazos: {
        inscricaoFim: '20/12/2026',
        votacaoInicio: '22/12/2026',
        votacaoFim: '23/12/2026',
        recursoFim: '26/12/2026',
      },
    },
    {
      id: 'el-4',
      titulo: 'Colegiado DA Ciências Naturais',
      representacaoNome: 'DA de Ciências Naturais',
      tipoRepresentacao: 'DA',
      campus: 'Campus II · CCNT',
      modalidade: 'Online',
      status: 'Em Recurso',
      chapasCount: 2,
      votosRegistrados: 486,
      eleitoresAptos: 620,
      quorumMinimo: 45,
      prazos: {
        inscricaoFim: '25/11/2026',
        votacaoInicio: '01/12/2026',
        votacaoFim: '05/12/2026',
        recursoFim: '14/12/2026',
      },
    },
    {
      id: 'el-5',
      titulo: 'Coordenação Clube de Robótica',
      representacaoNome: 'Clube de Robótica e Inovação',
      tipoRepresentacao: 'Clubes',
      campus: 'Campus II · CCNT',
      modalidade: 'Online',
      status: 'Apuração',
      chapasCount: 2,
      votosRegistrados: 164,
      eleitoresAptos: 210,
      quorumMinimo: 30,
      prazos: {
        inscricaoFim: '28/11/2026',
        votacaoInicio: '06/12/2026',
        votacaoFim: '12/12/2026',
        recursoFim: '15/12/2026',
      },
    },
    {
      id: 'el-6',
      titulo: 'Representação Discente CCSE 2026',
      representacaoNome: 'CA de Engenharia de Software',
      tipoRepresentacao: 'CA',
      campus: 'Campus I · CCSE',
      modalidade: 'Presencial',
      status: 'Encerrada',
      chapasCount: 3,
      votosRegistrados: 790,
      eleitoresAptos: 920,
      quorumMinimo: 50,
      prazos: {
        inscricaoFim: '10/10/2026',
        votacaoInicio: '18/10/2026',
        votacaoFim: '20/10/2026',
        recursoFim: '23/10/2026',
      },
    },
  ])

  const pendencias = ref([
    {
      id: 'pen-1',
      tipo: 'chapa',
      titulo: 'Chapa InovaSoft · CA Engenharia',
      origem: 'Campus I · CCSE',
      solicitadoEm: 'Há 25 min',
      status: 'pendente',
    },
    {
      id: 'pen-2',
      tipo: 'recurso',
      titulo: 'Impugnação de urna · DA Naturais',
      origem: 'Comissão Eleitoral',
      solicitadoEm: 'Há 1 hora',
      status: 'pendente',
    },
    {
      id: 'pen-3',
      tipo: 'usuario',
      titulo: 'Validação de matrícula · Lucas Moraes',
      origem: 'Colégio Aplicação',
      solicitadoEm: 'Há 2 horas',
      status: 'pendente',
    },
    {
      id: 'pen-4',
      tipo: 'chapa',
      titulo: 'Chapa Força Atlética · Gestão 2027',
      origem: 'Campus III · CEDF',
      solicitadoEm: 'Ontem',
      status: 'pendente',
    },
    {
      id: 'pen-5',
      tipo: 'recurso',
      titulo: 'Revisão de prazo · Clube de Robótica',
      origem: 'Campus II · CCNT',
      solicitadoEm: 'Ontem',
      status: 'pendente',
    },
  ])

  const atasPendentesCount = ref(4)

  const votingStats = ref({
    labels: ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    presencial: [420, 580, 510, 740, 690, 860],
    online: [680, 920, 840, 1180, 1050, 1420],
  })

  const pendenciasAbertas = computed(() =>
    pendencias.value.filter((item) => item.status === 'pendente')
  )

  const usuariosPendentes = computed(() =>
    usuarios.value.filter((user) => user.status === 'pendente')
  )

  const usuariosAtivos = computed(() =>
    usuarios.value.filter((user) => user.status === 'ativo')
  )

  const quickStats = computed(() => {
    const eleicoesAtivas = eleicoes.value.filter((e) => e.status !== 'Encerrada').length
    const chapasInscritas = eleicoes.value.reduce((acc, e) => acc + e.chapasCount, 0)
    const votosRegistrados = eleicoes.value.reduce((acc, e) => acc + e.votosRegistrados, 0)
    const recursosEleicoes = eleicoes.value.filter((e) => e.status === 'Em Recurso').length
    const recursosPendentes = pendenciasAbertas.value.filter((p) => p.tipo === 'recurso').length

    return {
      eleicoesAtivas,
      chapasInscritas,
      votosRegistrados,
      representacoes: representacoes.value.length,
      recursosAbertos: recursosEleicoes + recursosPendentes,
      atasPendentes: atasPendentesCount.value,
    }
  })

  function setInstituicaoTipo(tipo) {
    if (tipo === 'universidade' || tipo === 'colegio') {
      instituicaoTipo.value = tipo
    }
  }

  function aprovarPendencia(id) {
    const item = pendencias.value.find((p) => p.id === id)
    if (item) {
      item.status = 'aprovado'
    }
  }

  function recusarPendencia(id) {
    const item = pendencias.value.find((p) => p.id === id)
    if (item) {
      item.status = 'recusado'
    }
  }

  function atualizarStatusEleicao(id, status) {
    const eleicao = eleicoes.value.find((e) => e.id === id)
    if (eleicao) {
      eleicao.status = status
    }
  }

  function atualizarRegrasEleicao(id, { quorumMinimo, prazos }) {
    const eleicao = eleicoes.value.find((e) => e.id === id)
    if (!eleicao) return
    if (typeof quorumMinimo === 'number') {
      eleicao.quorumMinimo = quorumMinimo
    }
    if (prazos) {
      eleicao.prazos = { ...eleicao.prazos, ...prazos }
    }
  }

  function adicionarEleicao(novaEleicao) {
    const id = `el-${Date.now()}`
    eleicoes.value.unshift({
      id,
      titulo: novaEleicao.titulo,
      representacaoNome: novaEleicao.representacaoNome || novaEleicao.tipoRepresentacao,
      tipoRepresentacao: novaEleicao.tipoRepresentacao,
      campus:
        novaEleicao.campus ||
        (instituicaoTipo.value === 'colegio' ? 'Colégio Aplicação' : 'Campus I · CCSE'),
      modalidade: novaEleicao.modalidade || 'Online',
      status: novaEleicao.status || 'Inscrições',
      chapasCount: Number(novaEleicao.chapasCount ?? 1),
      votosRegistrados: 0,
      eleitoresAptos: Number(novaEleicao.eleitoresAptos ?? 400),
      quorumMinimo: Number(novaEleicao.quorumMinimo ?? 50),
      prazos: {
        inscricaoFim: novaEleicao.prazos?.inscricaoFim || '20/12/2026',
        votacaoInicio: novaEleicao.prazos?.votacaoInicio || '22/12/2026',
        votacaoFim: novaEleicao.prazos?.votacaoFim || '28/12/2026',
        recursoFim: novaEleicao.prazos?.recursoFim || '30/12/2026',
      },
    })
  }

  function adicionarRepresentacao(payload) {
    const cargosLimpos = (payload.cargos || [])
      .filter((c) => c.titulo && c.titulo.trim())
      .map((c) => ({
        titulo: c.titulo.trim(),
        titular: payload.possuiEquipe ? (c.titular || '').trim() : '',
      }))

    representacoes.value.unshift({
      id: `rep-${Date.now()}`,
      nome: payload.nome.trim(),
      tipo: payload.tipo,
      instituicaoTipo: payload.instituicaoTipo,
      campus: payload.campus.trim(),
      membros: cargosLimpos.length,
      ativa: true,
      possuiEquipe: Boolean(payload.possuiEquipe),
      temPresidenteEleito: Boolean(payload.temPresidenteEleito),
      presidenteNome: payload.temPresidenteEleito
        ? (payload.presidenteNome || '').trim() || 'A definir'
        : null,
      cargos: cargosLimpos,
    })
  }

  function aprovarUsuario(id) {
    const user = usuarios.value.find((u) => u.id === id)
    if (user) {
      user.status = 'ativo'
      if (!user.papeis.length) {
        user.papeis.push({
          contexto: user.campus || 'Institucional (Geral)',
          papel: 'Eleitor',
          chapaVinculada: '',
        })
      }
    }
  }

  function recusarUsuario(id) {
    const user = usuarios.value.find((u) => u.id === id)
    if (user) {
      user.status = 'recusado'
    }
  }

  function atribuirPapelUsuario(id, { contexto, papel, chapaVinculada = '' }) {
    const user = usuarios.value.find((u) => u.id === id)
    if (!user) return
    user.papeis.push({
      contexto,
      papel,
      chapaVinculada,
    })
  }

  function removerPapelUsuario(id, index) {
    const user = usuarios.value.find((u) => u.id === id)
    if (!user) return
    user.papeis.splice(index, 1)
  }

  function login({ email, nome, papel } = {}) {
    autenticado.value = true
    usuarioAtual.value = {
      nome: nome || (email ? email.split('@')[0] : 'Maria Silva'),
      email: email || 'maria.silva@uepa.br',
      papel: papel || 'Administrador Institucional',
    }
  }

  function logout() {
    autenticado.value = false
  }

  function solicitarCadastro({ nome, email, tipoInstituicao }) {
    if (tipoInstituicao === 'universidade' || tipoInstituicao === 'colegio') {
      instituicaoTipo.value = tipoInstituicao
    }
    usuarios.value.unshift({
      id: `usr-${Date.now()}`,
      nome: nome.trim(),
      email: email.trim(),
      matricula: String(Math.floor(202600000 + Math.random() * 99999)),
      campus: tipoInstituicao === 'colegio' ? 'Colégio Aplicação' : 'Campus I · CCSE',
      solicitadoEm: 'Agora',
      status: 'pendente',
      papeis: [],
    })
  }

  return {
    instituicaoTipo,
    autenticado,
    usuarioAtual,
    representacoes,
    eleicoes,
    pendencias,
    atasPendentesCount,
    votingStats,
    chapasDisponiveis,
    usuarios,
    pendenciasAbertas,
    usuariosPendentes,
    usuariosAtivos,
    quickStats,
    setInstituicaoTipo,
    aprovarPendencia,
    recusarPendencia,
    atualizarStatusEleicao,
    atualizarRegrasEleicao,
    adicionarEleicao,
    adicionarRepresentacao,
    aprovarUsuario,
    recusarUsuario,
    atribuirPapelUsuario,
    removerPapelUsuario,
    login,
    logout,
    solicitarCadastro,
  }
})
