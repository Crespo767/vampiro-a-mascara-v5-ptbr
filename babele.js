// Registra no Babele as traducoes PT-BR dos compendios deste modulo.
Hooks.once('init', () => {
  if (!game.babele) return console.warn('vampiro-a-mascara-v5-ptbr | Babele nao esta ativo: os compendios aparecerao em ingles.')
  game.babele.register({ module: 'vampiro-a-mascara-v5-ptbr', lang: 'pt-BR', dir: 'lang/pt-BR/compendium' })
})

// Antagonistas: as pastas seguem a ordem dos livros (Manual Básico, Guia, Lobisomem, Caçador), e não a alfabética.
// O modo de ordenação é preferência do cliente; só o definimos se o usuário ainda não escolheu um (o botão de ordenar continua valendo).
Hooks.once('ready', () => {
  const pack = 'vampiro-a-mascara-v5-ptbr.antagonistas'
  const modes = game.settings.get('core', 'collectionSortingModes')
  if (!modes[pack]) game.settings.set('core', 'collectionSortingModes', { ...modes, [pack]: 'm' })
})
