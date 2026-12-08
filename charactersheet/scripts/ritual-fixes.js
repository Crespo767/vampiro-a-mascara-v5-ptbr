// [vtm5e-ptbr] Dois Rituais de Feitiçaria de Sangue estavam cadastrados no
// compêndio de Disciplinas como poderes comuns de Feitiçaria de Sangue
// (system.discipline "sorcery"), e por isso apareciam no grupo errado da
// ficha e sem a rolagem de Ritual. No Manual Básico (pp. 276 e 278) os dois
// são Rituais: Wake with Evening's Freshness (nível 1) e Warding Circle
// against Ghouls (nível 2). Corrige os itens nas fichas (atores do mundo e
// tokens não vinculados) e no compêndio do módulo, uma vez por carga do
// mundo, só para o Mestre. A correção é idempotente: depois de aplicada,
// não encontra mais nada para mudar.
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

function ritualFix (item) {
  if (item?.type !== 'power' || item.system?.discipline !== 'sorcery') return null
  const level = MISFILED_RITUALS.get(item.name)
  if (!level) return null
  return { _id: item.id ?? item._id, 'system.discipline': 'rituals', 'system.level': level }
}

async function fixActors () {
  const actors = new Set(game.actors)
  for (const scene of game.scenes) {
    for (const token of scene.tokens) {
      if (!token.actorLink && token.actor) actors.add(token.actor)
    }
  }
  for (const actor of actors) {
    const updates = actor.items.map(ritualFix).filter(Boolean)
    if (!updates.length) continue
    try {
      await actor.updateEmbeddedDocuments('Item', updates)
    } catch (err) {
      console.warn(`${MODULE_ID} | Não foi possível corrigir os Rituais de ${actor.name}`, err)
    }
  }
}

async function fixPack () {
  const pack = game.packs.get(PACK_ID)
  if (!pack) return
  const index = await pack.getIndex({ fields: ['system.discipline'] })
  const ids = index
    .filter(entry => entry.type === 'power' && entry.system?.discipline === 'sorcery' && MISFILED_RITUALS.has(entry.name))
    .map(entry => entry._id)
  if (!ids.length) return
  const wasLocked = pack.locked
  try {
    if (wasLocked) await pack.configure({ locked: false })
    const docs = await pack.getDocuments({ _id__in: ids })
    const updates = docs.map(doc => {
      const level = MISFILED_RITUALS.get(doc.name) ?? MISFILED_RITUALS.get(index.get(doc.id)?.name)
      return level ? { _id: doc.id, 'system.discipline': 'rituals', 'system.level': level } : null
    }).filter(Boolean)
    if (updates.length) await Item.implementation.updateDocuments(updates, { pack: PACK_ID })
  } catch (err) {
    console.warn(`${MODULE_ID} | Não foi possível corrigir os Rituais do compêndio`, err)
  } finally {
    if (wasLocked) await pack.configure({ locked: true })
  }
}

export function registerRitualFixes () {
  Hooks.once('ready', async () => {
    if (!game.user.isGM) return
    await fixActors()
    await fixPack()
  })
}
