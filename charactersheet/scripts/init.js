import { CharacterSheetVampireActorSheet } from './vampire-actor-sheet.js'
import { CharacterSheetGhoulActorSheet } from './ghoul-actor-sheet.js'
import { CharacterSheetMortalActorSheet } from './mortal-actor-sheet.js'
import { CharacterSheetSPCActorSheet } from './spc-actor-sheet.js'
import { CharacterSheetHunterActorSheet } from './hunter-actor-sheet.js'
import { CharacterSheetWerewolfActorSheet } from './werewolf-actor-sheet.js'
import { onFeed, registerResonanceExpiry } from './feed.js'
import { bindTraitDecrement, bindSkillEditContextMenu } from './shared-context.js'
import { registerLocalizedSheetRefresh, SHEET_ITEM_LIST_TEMPLATES } from './sheet-refresh.js'
import { registerExperienceLedger } from './experience-ledger.js'
import { bindConditionInfo } from './condition-info.js'
import { registerRitualFixes } from './ritual-fixes.js'

const MODULE_ID = 'vampiro-a-mascara-v5-ptbr'

Hooks.once('init', () => {
  console.log(`${MODULE_ID} | Initializing`)
  registerResonanceExpiry()
  registerExperienceLedger()
  registerLocalizedSheetRefresh()
  registerRitualFixes()

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetVampireActorSheet, {
    types: ['vampire'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetGhoulActorSheet, {
    types: ['ghoul'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetSPCActorSheet, {
    types: ['spc'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetMortalActorSheet, {
    types: ['mortal'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetHunterActorSheet, {
    types: ['hunter'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, 'wod5e', CharacterSheetWerewolfActorSheet, {
    types: ['werewolf'],
    makeDefault: true,
    label: 'Ficha de Personagem VtM5e (PT-BR)'
  })

  // Header wallet: cash on hand in pt-BR digits (5.000; 12,5).
  Handlebars.registerHelper('csWalletMoney', value => (Number(value) || 0).toLocaleString('pt-BR', { maximumFractionDigits: 2 }))

  // Preload the partials included within a sheet part.
  foundry.applications.handlebars.loadTemplates([
    `modules/${MODULE_ID}/charactersheet/templates/header-damage-track.hbs`,
    `modules/${MODULE_ID}/charactersheet/templates/header-humanity.hbs`,
    `modules/${MODULE_ID}/charactersheet/templates/header-wallet.hbs`,
    `modules/${MODULE_ID}/charactersheet/templates/renown.hbs`,
    ...SHEET_ITEM_LIST_TEMPLATES
  ])

  // Public API, same pattern vtm5e-automation uses to expose its own
  // functions (e.g. rollWeaponAttack, rollPower) to the Argon HUD companion
  // (enhancedcombathud-wod5e) - set at init time so it's guaranteed ready
  // before that module's argonInit-time panel registration needs it. Feed
  // lives here (not on the sheet) since Jake wants it reachable from the
  // Argon HUD instead of a sheet button.
  game.modules.get(MODULE_ID).api = Object.assign(game.modules.get(MODULE_ID).api ?? {}, { onFeed })
})

// [vtm5e-ptbr] Nomes longos (Folhas de História, Potência de Sangue 0 etc.)
// não cabiam no campo de nome da ficha de item do wod5e (input com fonte
// grande e largura fixa). Diminui a fonte só quando o nome não cabe.
const ITEM_NAME_MIN_FONT_PX = 13
function fitItemName (input) {
  if (!input?.isConnected) return
  input.style.fontSize = ''
  let size = parseFloat(getComputedStyle(input).fontSize)
  while (input.scrollWidth > input.clientWidth && size > ITEM_NAME_MIN_FONT_PX) {
    size -= 1
    input.style.fontSize = `${size}px`
  }
}
// [vtm5e-ptbr] Nome no cabeçalho das fichas do módulo (.cs-header). Um input
// não quebra linha, então nomes longos ("Afonso de Alvarenga — Príncipe
// (Ventrue)") ficavam cortados com reticências mesmo com a fonte mínima.
// Troca o input por um textarea de uma linha lógica (Enter confirma, quebras
// de linha são removidas) que reduz a fonte até HEADER_NAME_ONE_LINE_MIN_PX e,
// se ainda não couber, quebra em até duas linhas, reduzindo até
// HEADER_NAME_MIN_PX. O subtítulo (Clã • Predador, Domitor etc.) passa para
// dentro do bloco do nome, para acompanhar a altura dele.
const HEADER_NAME_ONE_LINE_MIN_PX = 16
const HEADER_NAME_WRAP_PX = 18
const HEADER_NAME_MIN_PX = 12
const HEADER_NAME_MAX_LINES = 2

function fitHeaderName (field) {
  if (!field?.isConnected || !field.clientWidth) return
  field.style.fontSize = ''
  field.style.height = 'auto'
  field.classList.remove('cs-name-wrapped')
  let size = parseFloat(getComputedStyle(field).fontSize)
  const lineHeight = () => parseFloat(getComputedStyle(field).lineHeight) || size * 1.1
  const overflows = () => field.scrollWidth > field.clientWidth + 1
  const tooTall = () => field.scrollHeight > lineHeight() * HEADER_NAME_MAX_LINES + 2

  // 1) Uma linha só: textarea com nowrap rola na horizontal se não couber.
  while (overflows() && size > HEADER_NAME_ONE_LINE_MIN_PX) {
    size -= 1
    field.style.fontSize = `${size}px`
  }
  // 2) Duas linhas: libera a quebra e reduz até caber.
  if (overflows()) {
    field.classList.add('cs-name-wrapped')
    size = Math.min(size, HEADER_NAME_WRAP_PX)
    field.style.fontSize = `${size}px`
    while (tooTall() && size > HEADER_NAME_MIN_PX) {
      size -= 1
      field.style.fontSize = `${size}px`
    }
  }
  field.style.height = `${field.scrollHeight}px`
}

function upgradeHeaderName (root) {
  const profile = root?.querySelector('.cs-header .header-profile')
  const input = profile?.querySelector('input.charname')
  if (!input) return profile?.querySelector('textarea.charname') ?? null

  const field = document.createElement('textarea')
  for (const attr of input.attributes) {
    if (!['type', 'value', 'style'].includes(attr.name)) field.setAttribute(attr.name, attr.value)
  }
  field.value = input.value
  field.rows = 1
  field.spellcheck = false
  input.replaceWith(field)

  field.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      field.blur()
    }
  })
  field.addEventListener('input', () => {
    if (/[\r\n]/.test(field.value)) field.value = field.value.replace(/[\r\n]+/g, ' ')
    fitHeaderName(field)
  })

  // Subtítulo para dentro do bloco do nome (ver .cs-name-block no CSS).
  const nameField = field.closest('.name-field')
  const subtitle = profile.closest('.cs-header-identity')?.querySelector(':scope > .cs-header-subtitle, :scope > .cs-domitor-field')
  if (nameField && subtitle) {
    nameField.classList.add('cs-name-block')
    nameField.append(subtitle)
  }
  return field
}

function bindHeaderNameResize (app) {
  if (app._vtm5eNameObserver || typeof ResizeObserver === 'undefined') return
  let last = 0
  app._vtm5eNameObserver = new ResizeObserver(() => {
    const field = app.element?.querySelector('.cs-header textarea.charname')
    const width = field?.clientWidth ?? 0
    if (!field || width === last) return
    last = width
    fitHeaderName(field)
  })
  // Observa a janela (que persiste), não o cabeçalho: as partes da ficha são
  // recriadas a cada renderização.
  if (app.element) app._vtm5eNameObserver.observe(app.element)
}

Hooks.on('renderDocumentSheetV2', (app) => {
  if (app.document instanceof Actor) {
    bindTraitDecrement(app)
    bindSkillEditContextMenu(app)
    bindConditionInfo(app)
  }

  if (app.document instanceof Actor && app.element?.querySelector('.cs-header .header-profile')) {
    const field = upgradeHeaderName(app.element)
    // Fonte do cabeçalho pode carregar depois; ajusta agora e de novo em seguida.
    fitHeaderName(field)
    setTimeout(() => fitHeaderName(app.element?.querySelector('.cs-header textarea.charname')), 100)
    document.fonts?.ready?.then(() => fitHeaderName(app.element?.querySelector('.cs-header textarea.charname')))
    bindHeaderNameResize(app)
    return
  }

  // Item: campo de nome do wod5e. Ator: nome das fichas do wod5e (PdN, grupo:
  // 250 px).
  const selector = app.document instanceof Item
    ? 'input.itemname'
    : (app.document instanceof Actor ? '.header-profile .charname' : null)
  if (!selector) return
  // A ficha pode trocar o campo depois deste hook; busca de novo no ajuste.
  setTimeout(() => {
    const input = app.element?.querySelector(selector)
    if (!input) return
    fitItemName(input)
    if (!input.dataset.vtm5eFit) {
      input.dataset.vtm5eFit = '1'
      input.addEventListener('input', () => fitItemName(input))
    }
  }, 50)
})

// [vtm5e-ptbr] No wod5e 5.3.15, fechar a janela "Selecione a Rolagem" pelo X
// devolve null (só o botão Cancelar devolve 'cancel'), e RollFromDataset
// tenta ler null.skillSelect, deixando um erro no console. Trata esse caso
// como cancelamento; qualquer outro erro continua aparecendo normalmente.
Hooks.once('init', () => {
  const api = globalThis.WOD5E?.api
  const original = api?.RollFromDataset
  if (typeof original !== 'function' || original.vtm5eCancelGuard) return
  const guarded = async function (...args) {
    try {
      return await original.apply(this, args)
    } catch (error) {
      if (error instanceof TypeError && /reading 'skillSelect'/.test(error.message)) return
      throw error
    }
  }
  guarded.vtm5eCancelGuard = true
  api.RollFromDataset = guarded
})
