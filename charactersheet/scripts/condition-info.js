// [vtm5e-ptbr] Quadro de informações das Condições da ficha.
// Na lista de Condições (condition-rows.hbs), o ícone continua mandando a
// condição para o chat (itemChat do wod5e) e o nome abre este quadro, preso
// logo abaixo dele, com a descrição da condição. Fecha clicando fora, no X,
// com Esc, clicando no nome de novo ou fechando a ficha.

import { stripManagedNote } from '../../automation/scripts/condition-application.js'

let openInfo = null // { element, anchor, itemUuid, cleanup }

function escapeHtml (text) {
  const div = document.createElement('div')
  div.textContent = text ?? ''
  return div.innerHTML
}

export function closeConditionInfo () {
  if (!openInfo) return
  openInfo.cleanup()
  openInfo.element.remove()
  openInfo.anchor?.classList.remove('cs-condition-name-open')
  openInfo = null
}

function placeInfo (element, anchor) {
  const margin = 8
  const rect = anchor.getBoundingClientRect()
  const width = element.offsetWidth
  const height = element.offsetHeight
  let left = rect.left
  if (left + width > window.innerWidth - margin) left = window.innerWidth - margin - width
  left = Math.max(margin, left)
  let top = rect.bottom + 6
  // Sem espaço embaixo: abre para cima.
  if (top + height > window.innerHeight - margin && rect.top - 6 - height > margin) top = rect.top - 6 - height
  element.style.left = `${Math.round(left)}px`
  element.style.top = `${Math.round(Math.max(margin, top))}px`
}

async function showConditionInfo (app, anchor) {
  const item = app.document.items.get(anchor.dataset.itemId)
  if (!item) return
  if (openInfo?.itemUuid === item.uuid) return closeConditionInfo()
  closeConditionInfo()
  // O tooltip "Ver informações" do nome ficaria por cima do quadro.
  game.tooltip?.deactivate?.()

  const TextEditor = foundry.applications.ux.TextEditor.implementation
  const description = await TextEditor.enrichHTML(stripManagedNote(item.system.description ?? ''), {
    relativeTo: item,
    secrets: item.isOwner,
    rollData: item.getRollData?.() ?? {}
  })

  const element = document.createElement('aside')
  element.className = 'vtm5e-condition-info'
  element.setAttribute('role', 'dialog')
  element.setAttribute('aria-label', item.name)
  element.innerHTML = `
    <header class="vtm5e-condition-info-header">
      <img src="${escapeHtml(item.img)}" alt="" width="28" height="28">
      <h3>${escapeHtml(item.name)}</h3>
      <a class="vtm5e-condition-info-close" role="button" aria-label="Fechar"><i class="fas fa-times"></i></a>
    </header>
    ${item.system.suppressed ? '<p class="vtm5e-condition-info-suppressed"><i class="fa-solid fa-toggle-off"></i> Suprimida: sem efeito no momento.</p>' : ''}
    <div class="vtm5e-condition-info-body">${description?.trim() ? description : '<p class="vtm5e-condition-info-empty">Esta condição não tem descrição.</p>'}</div>`
  document.body.append(element)
  anchor.classList.add('cs-condition-name-open')
  placeInfo(element, anchor)

  const onPointerDown = (event) => {
    if (element.contains(event.target) || anchor.contains(event.target)) return
    closeConditionInfo()
  }
  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      closeConditionInfo()
    }
  }
  const onReflow = () => {
    if (!anchor.isConnected) return closeConditionInfo()
    placeInfo(element, anchor)
  }
  element.querySelector('.vtm5e-condition-info-close').addEventListener('click', closeConditionInfo)
  document.addEventListener('pointerdown', onPointerDown, true)
  document.addEventListener('keydown', onKeyDown, true)
  window.addEventListener('resize', onReflow)
  // Rolagem da ficha ou janela arrastada: acompanha o nome.
  document.addEventListener('scroll', onReflow, true)
  const observer = new MutationObserver(onReflow)
  if (app.element) observer.observe(app.element, { attributes: true, attributeFilter: ['style'] })

  openInfo = {
    element,
    anchor,
    itemUuid: item.uuid,
    appId: app.id,
    cleanup: () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('resize', onReflow)
      document.removeEventListener('scroll', onReflow, true)
      observer.disconnect()
    }
  }
}

// Liga o clique no nome uma vez por ficha (delegado na janela, que persiste
// entre renderizações e entre as trocas de lista feitas por sheet-refresh.js).
export function bindConditionInfo (app) {
  const root = app.element
  if (!root || root.dataset.vtm5eConditionInfo) return
  root.dataset.vtm5eConditionInfo = '1'
  const open = (event) => {
    const anchor = event.target.closest('.cs-condition-name')
    if (!anchor || !root.contains(anchor)) return
    event.preventDefault()
    event.stopPropagation()
    showConditionInfo(app, anchor)
  }
  root.addEventListener('click', open)
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') open(event)
  })
}

Hooks.on('closeDocumentSheetV2', (app) => {
  if (openInfo?.appId === app.id) closeConditionInfo()
})
