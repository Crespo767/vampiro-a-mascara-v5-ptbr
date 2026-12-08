// [vtm5e-ptbr] Dois Rituais de Feitiçaria de Sangue estavam cadastrados no
// compêndio de Disciplinas como poderes comuns de Feitiçaria de Sangue
// (system.discipline "sorcery"), e por isso apareciam no grupo errado da
// ficha e sem a rolagem de Ritual. No Manual Básico (pp. 276 e 278) os dois
// são Rituais: Wake with Evening's Freshness (nível 1) e Warding Circle
// against Ghouls (nível 2). Corrige os itens nas fichas (atores do mundo e
// tokens não vinculados) e no compêndio do módulo, uma vez por carga do
// mundo, só para o Mestre. A correção é idempotente: depois de aplicada,
// não encontra mais nada para mudar.
//
// Na mesma passada, preenche a parada de dados dos poderes cujo texto pede
// uma rolagem de quem usa o poder, mas que vinham sem parada no compêndio
// (sem parada, a ficha não mostra o dado). As paradas são as do próprio
// texto de cada poder ("Parada de Dados" ou "Sistema"). Só preenche quando a
// parada está vazia, para não desfazer uma parada que o grupo tenha ajustado.
const MODULE_ID = 'vampiro-a-mascara-v5-ptbr'
const PACK_ID = `${MODULE_ID}.disciplines`

const MISFILED_RITUALS = new Map([
  ['Despertar com o Frescor do Anoitecer', 1],
  ["Wake with Evening's Freshness", 1],
  ['Wake with Evening’s Freshness', 1],
  ['Círculo de Proteção contra Carniçais', 2],
  ['Warding Circle against Ghouls', 2],
  ['Warding Circle Against Ghouls', 2]
])

const A = k => `attributes.${k}`
const D = k => `disciplines.${k}`

// Nome do poder → caminhos da parada de quem usa o poder.
const MISSING_POOLS = new Map([
  ['Conector', [A('resolve'), D('alchemy')]],
  ['Lista de Amigos', [A('intelligence'), D('alchemy')]],
  ['Rumor', [A('manipulation'), D('alchemy')]],
  ['Mandagloire', [A('stamina'), D('alchemy')]],
  ['Hieros Gamos Profano', [A('stamina'), A('resolve')]],
  ['Personalidade Tóxica', [A('strength'), D('alchemy')]],
  ['Amaranto Florido', [A('resolve'), D('alchemy')]],
  ['Comando do Mensageiro', [A('charisma'), D('dominate')]],
  ['Dementação', [A('manipulation'), D('dominate')]],
  ['Diretriz Submersa', [A('manipulation'), D('dominate')]],
  ['Feras Tenazes', [A('stamina'), D('animalism')]],
  ['Desaparecer', [A('wits'), D('obfuscate')]],
  ['Disfarce do Impostor', [A('wits'), D('obfuscate')]],
  ['Servo das Sombras', [A('wits'), D('oblivion')]],
  ['Verdade do Sangue', [A('resolve'), D('sorcery')]],
  ['O Chamado de Dagon', [A('resolve'), D('sorcery')]],
  ['Andarilho do Fogo', [A('stamina'), A('resolve')]]
])

function poolFix (item) {
  if (item?.type !== 'power') return null
  const paths = MISSING_POOLS.get(item.name)
  if (!paths || Object.keys(item.system?.dicepool ?? {}).length) return null
  const dicepool = {}
  for (const path of paths) dicepool[foundry.utils.randomID(8)] = { path }
  return { 'system.dicepool': dicepool }
}

function ritualFix (item) {
  if (item?.type !== 'power' || item.system?.discipline !== 'sorcery') return null
  const level = MISFILED_RITUALS.get(item.name)
  if (!level) return null
  return { 'system.discipline': 'rituals', 'system.level': level }
}

// As oito Proteções e Círculos de Proteção só remetiam às "regras padrão"
// (Manual Básico, p. 275). A tradução do compêndio agora traz essas regras no
// próprio texto; as cópias já arrastadas para as fichas recebem o texto novo
// do compêndio, uma vez (o marcador abaixo impede repetir).
const WARD_IDS = [
  'RxB4r0EYFzn4lCDh', 'prWaqBaQRmkVIS6M', 'AmQD8nTMveykzlyB', 'hOnTX8eMdYCr7HU6',
  'qAqROiLe03kERTWy', 'rRo6BRaXTIgxd0A7', 'Yuu3WkK03qPUdWRL', 'OeIweEimZiq8Irgg'
]
const WARD_MARKER = 'Sistema (regras padrão'
let wardTexts = new Map()

async function loadWardTexts () {
  const pack = game.packs.get(PACK_ID)
  if (!pack) return
  try {
    const docs = await pack.getDocuments({ _id__in: WARD_IDS })
    wardTexts = new Map(docs
      .filter(doc => doc.system?.description?.includes(WARD_MARKER))
      .map(doc => [doc.name, doc.system.description]))
  } catch (err) {
    console.warn(`${MODULE_ID} | Não foi possível ler as Proteções do compêndio`, err)
  }
}

function wardFix (item) {
  if (item?.type !== 'power') return null
  const text = wardTexts.get(item.name)
  if (!text || item.system?.description?.includes(WARD_MARKER)) return null
  return { 'system.description': text }
}

function itemFix (item) {
  const update = { ...(ritualFix(item) ?? {}), ...(poolFix(item) ?? {}), ...(wardFix(item) ?? {}) }
  if (!Object.keys(update).length) return null
  return { _id: item.id ?? item._id, ...update }
}

async function fixActors () {
  const actors = new Set(game.actors)
  for (const scene of game.scenes) {
    for (const token of scene.tokens) {
      if (!token.actorLink && token.actor) actors.add(token.actor)
    }
  }
  for (const actor of actors) {
    const updates = actor.items.map(itemFix).filter(Boolean)
    if (!updates.length) continue
    try {
      await actor.updateEmbeddedDocuments('Item', updates)
    } catch (err) {
      console.warn(`${MODULE_ID} | Não foi possível corrigir os poderes de ${actor.name}`, err)
    }
  }
}

async function fixPack () {
  const pack = game.packs.get(PACK_ID)
  if (!pack) return
  const index = await pack.getIndex({ fields: ['system.discipline', 'system.dicepool'] })
  const ids = index
    .filter(entry => entry.type === 'power' && (
      (entry.system?.discipline === 'sorcery' && MISFILED_RITUALS.has(entry.name)) ||
      (MISSING_POOLS.has(entry.name) && !Object.keys(entry.system?.dicepool ?? {}).length)))
    .map(entry => entry._id)
  if (!ids.length) return
  const wasLocked = pack.locked
  try {
    if (wasLocked) await pack.configure({ locked: false })
    const docs = await pack.getDocuments({ _id__in: ids })
    const updates = docs.map(itemFix).filter(Boolean)
    if (updates.length) await Item.implementation.updateDocuments(updates, { pack: PACK_ID })
  } catch (err) {
    console.warn(`${MODULE_ID} | Não foi possível corrigir os poderes do compêndio`, err)
  } finally {
    if (wasLocked) await pack.configure({ locked: true })
  }
}

export function registerRitualFixes () {
  Hooks.once('ready', async () => {
    if (!game.users.activeGM?.isSelf) return
    await loadWardTexts()
    await fixActors()
    await fixPack()
  })
}
