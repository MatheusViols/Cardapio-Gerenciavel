// src/composables/useTheme.js
import padrao from '../themes/default.js'
import anoNovo from '../themes/anoNovo.js'

const temas = [anoNovo] // novas datas comemorativas entram aqui

export function escolherTema(agora) {
  const hoje = `${agora.getMonth() + 1}-${agora.getDate()}`
    .split('-').map((n) => n.padStart(2, '0')).join('-')

  const tema = temas.find(({ periodo: { inicio, fim } }) =>
    inicio <= fim
      ? hoje >= inicio && hoje <= fim
      : hoje >= inicio || hoje <= fim, // período que vira o ano
  ) ?? padrao

  if (!tema.countdown) return { tema, countdown: null }

  const { inicio } = tema.periodo
  let ano = agora.getFullYear()
  if (inicio > tema.periodo.fim && hoje <= tema.periodo.fim) ano -= 1 // ano em que começou
  if (tema.countdown.alvo < inicio) ano += 1

  const data = new Date(`${ano}-${tema.countdown.alvo}T00:00:00`)
  return { tema, countdown: { rotulo: tema.countdown.rotulo, data } }
}

export function useTheme() {
  // só em desenvolvimento: ?data=2027-01-05 simula outra data
  const teste = import.meta.env.DEV && new URLSearchParams(location.search).get('data')
  const resultado = escolherTema(teste ? new Date(`${teste}T12:00:00`) : new Date())

  for (const [variavel, valor] of Object.entries(resultado.tema.cores)) {
    document.documentElement.style.setProperty(variavel, valor)
  }
  return resultado
}
