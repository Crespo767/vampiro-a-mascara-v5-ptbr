// [vtm5e-ptbr] Criação automática de Mortais e Carniçais jogadores, guiada pelos mesmos arquétipos dos
// Vampiros (auto-archetypes.js). As regras de ficha continuam as do módulo para mortais: cotas de
// Atributos e Habilidades do Manual Básico (p. 136), Especializações gratuitas, Humanidade 7, 7 pontos
// de Vantagens e 2 de Defeitos só das pastas permitidas a mortais (e a Carniçais, as de Carniçal).
// O Carniçal recebe um domitor e 1 ponto numa Disciplina do clã dele, com um poder de nível 1
// (Guia do Jogador). Os textos de Vampiro (Abraço, senhor, corte...) são filtrados.

import { ATTRIBUTE_GROUPS, SKILL_GROUPS, ATTRIBUTE_RATING_QUOTA, SKILL_DISTRIBUTIONS } from './chargen-app.js'
import { clanCreationGrants, applyDerivedTrackers, displayLabel, chronicleSettings, powerRequirementFailures, exclusionConflicts } from './grant-engine.js'
import { getClanKey } from '../../clans/scripts/clan-key.js'
import { ARCHETYPES } from './auto-archetypes.js'
import {
  prioritized, assignByPriority, reservedTokens, makeName, date, attributeLabel, buyBudget, addFreeSpecialties,
  convictionsHtml, tenetsHtml, featureSummary, disciplineSummary, RESOURCES_CASH, UNDEAD_TEXT, range, escape, dots, lower
} from './auto-vampire.js'

const ID = 'vampiro-a-mascara-v5-ptbr'
const copy = doc => { const data = doc.toObject(); delete data._id; delete data.ownership; return data }
const enName = doc => doc?.flags?.babele?.originalName ?? doc?.name
const discId = id => id === 'bloodsorcery' ? 'sorcery' : id

const MORTAL_FLAWS = [['Inimigo', 1], ['Malquisto', 1], ['Dependência', 1], ['Segredo Sombrio', 1], ['Perseguidores', 1], ['Infâmia', 1]]

function verify (condition, message) {
  if (!condition) throw new Error(`Auditoria incompleta: ${message}.`)
}

// Escolhe um texto do arquétipo que sirva para quem está vivo.
function livingText (list, rand, fallback) {
  const ok = list.filter(t => !UNDEAD_TEXT.test(t))
  return ok.length ? rand(ok) : fallback
}

async function addGhoulDiscipline (actor, clans, powers, archetype, rand) {
  const domitorClans = clans.filter(doc => doc.type === 'clan' && !['thin-blooded', 'thin-blood', 'sangue-ralo', 'caitiff'].includes(getClanKey(doc)))
  const clan = rand(domitorClans)
  const choices = [...new Set(clanCreationGrants(clan).filter(g => g.type === 'clanDisciplines' || g.type === 'disciplineDot')
    .flatMap(g => (g.choices ?? []).map(c => discId(typeof c === 'string' ? c : c.discipline))).filter(Boolean))]
  const preferred = archetype.disciplines.map(discId).filter(id => choices.includes(id))
  const discipline = preferred[0] ?? rand(choices)
  // Com 1 ponto, só poderes de nível 1 sem Amálgama de outra Disciplina (ex.: Olhos da Serpente exige Proteanismo 1).
  await actor.update({ [`system.disciplines.${discipline}.value`]: 1, [`system.disciplines.${discipline}.visible`]: true })
  const options = powers.filter(doc => doc.type === 'power' && discId(doc.system.discipline) === discipline && Number(doc.system.level) === 1 &&
    powerRequirementFailures(actor, doc).length === 0)
  if (!options.length) throw new Error(`Nenhum poder de nível 1 disponível em ${displayLabel(discipline)}.`)
  const data = copy(rand(options))
  data.system.discipline = discipline
  await actor.createEmbeddedDocuments('Item', [data])
  return { clan, discipline }
}

function auditCharacterMortal (actor, { attrs, skills, permitted, ghoul, discipline }) {
  const system = actor._source?.system ?? actor.system
  for (const [group, ratings] of Object.entries({ attributes: attrs, skills })) {
    verify(Object.entries(ratings).every(([id, value]) => system[group]?.[id]?.value === value), group === 'attributes' ? 'cota de Atributos incorreta' : 'cota de Habilidades incorreta')
  }
  verify(system.health?.max === attrs.stamina + 3, 'Vitalidade incorreta')
  verify(system.willpower?.max === attrs.composure + attrs.resolve, 'Força de Vontade incorreta')
  const features = actor.items.filter(i => i.type === 'feature')
  const totals = { merit: 0, background: 0, flaw: 0 }
  for (const item of features) {
    verify(Object.hasOwn(totals, item.system.featuretype) && permitted.some(doc => doc.name === item.name) && Number.isInteger(item.system.points) && item.system.points > 0,
      `Vantagem ou Defeito fora da lista permitida (${item.name})`)
    verify(!exclusionConflicts(actor, item).length, `${item.name} não combina com ${exclusionConflicts(actor, item).join(', ')}`)
    totals[item.system.featuretype] += item.system.points
  }
  verify(totals.merit + totals.background === 7 && totals.flaw === 2, 'orçamento de Vantagens ou Defeitos incorreto')
  const applied = actor.flags?.[ID]?.appliedFreeSpecialties ?? []
  verify(applied.length >= 1 && applied.every(e => skills[e.skill] > 0 && (system.skills[e.skill].bonuses ?? []).some(b => b.source === e.label)), 'Especializações incorretas')
  verify(system.humanity?.value === 7, 'Humanidade incorreta')
  const pairs = (system.headers.touchstones.match(/Convicção:/g) ?? []).length
  verify(pairs >= 1 && pairs <= 3 && (system.headers.tenets ?? '').trim(), 'Convicções, Pilares ou Princípios da Crônica incorretos')
  verify([...actor.items].every(item => ['feature', 'power', 'condition', 'weapon', 'armor', 'gear'].includes(item.type)), 'Item de ficha incompatível')
  const powers = actor.items.filter(i => i.type === 'power')
  const rated = Object.entries(system.disciplines ?? {}).filter(([, d]) => d.value)
  if (ghoul) {
    verify(powers.length === 1 && discId(powers[0].system.discipline) === discipline && Number(powers[0].system.level) === 1 &&
      rated.length === 1 && rated[0][0] === discipline && rated[0][1].value === 1 && (system.headers.domitor ?? '').trim() &&
      powerRequirementFailures(actor, powers[0]).length === 0, 'poder, Disciplina ou domitor incorreto')
  } else {
    verify(powers.length === 0 && rated.length === 0, 'poder ou Disciplina incompatível')
  }
}

// Monta a ficha (o Ator já existe). `permitted` são as Vantagens e Defeitos permitidos a este tipo.
export async function buildCharacterMortal (actor, { permitted, rand, log, name, archetype: archetypeChoice, gender: genderChoice, seed }) {
  const ghoul = actor.type === 'ghoul'
  const chron = chronicleSettings()
  const city = chron.city || 'sua cidade'
  const [clans, powers, equipment] = await Promise.all(['clans', 'disciplines', 'equipment'].map(s => game.packs.get(`${ID}.${s}`).getDocuments()))
  const archetype = ARCHETYPES.find(a => a.id === archetypeChoice) ?? rand(ARCHETYPES)
  const gender = ['m', 'f'].includes(genderChoice) ? genderChoice : rand(['m', 'f'])
  const g = text => String(text).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, m, f) => (gender === 'm' ? m : f))
  const reserved = reservedTokens(chron)
  const pcName = name?.trim() ? { full: name.trim(), first: name.trim().split(/\s+/)[0] } : makeName(gender, rand, reserved)
  const T = text => g(text).replaceAll('{cidade}', city).replaceAll('{nome}', pcName.first)

  const age = rand(range(20, 58))
  const birthYear = chron.year - age
  const attrOrder = prioritized(archetype.attrs, rand)
  const attrs = assignByPriority(attrOrder, ATTRIBUTE_RATING_QUOTA)
  for (let guard = 0; attrs.composure + attrs.resolve < 4 && guard < 4; guard++) {
    const low = attrs.composure <= attrs.resolve ? 'composure' : 'resolve'
    const swap = [...attrOrder].reverse().find(k => !['composure', 'resolve'].includes(k) && attrs[k] > attrs[low])
    if (!swap) break
    ;[attrs[low], attrs[swap]] = [attrs[swap], attrs[low]]
  }
  const distribution = rand(archetype.dists.filter(d => SKILL_DISTRIBUTIONS[d]))
  const quota = SKILL_DISTRIBUTIONS[distribution].quota
  const skillOrder = prioritized(archetype.skills, rand)
  const skills = assignByPriority(skillOrder.slice(0, Object.values(quota).reduce((a, b) => a + b, 0)), quota)
  const allSkills = Object.fromEntries(Object.values(SKILL_GROUPS).flat().map(k => [k, skills[k] ?? 0]))
  const allAttrs = Object.fromEntries(Object.values(ATTRIBUTE_GROUPS).flat().map(k => [k, attrs[k] ?? 0]))

  const updates = {
    name: pcName.full,
    'system.headers.concept': T(livingText(archetype.concepts, rand, archetype.label)),
    'system.headers.ambition': T(livingText(archetype.ambitions, rand, 'Proteger quem ama')),
    'system.headers.desire': T(livingText(archetype.desires, rand, 'Descobrir o que está acontecendo na cidade')),
    'system.headers.chronicle': chron.name,
    'system.headers.tenets': tenetsHtml(chron),
    'system.headers.touchstones': convictionsHtml(archetype, pcName.first, age, rand, reserved, g, { living: true }),
    'system.bio.dateof.birth': date(birthYear, rand),
    'system.bio.age.trueage': String(age),
    'system.bio.age.apparent': String(age),
    'system.humanity.value': 7,
    [`flags.${ID}.skillDistribution`]: distribution
  }
  for (const [k, v] of Object.entries(allAttrs)) updates[`system.attributes.${k}.value`] = v
  for (const [k, v] of Object.entries(allSkills)) updates[`system.skills.${k}.value`] = v
  await actor.update(updates)
  await addFreeSpecialties(actor, archetype, skillOrder, rand)

  let ghoulInfo = null
  if (ghoul) {
    ghoulInfo = await addGhoulDiscipline(actor, clans, powers, archetype, rand)
    const domitor = makeName(rand(['m', 'f']), rand, reserved)
    const years = rand(range(1, 20))
    ghoulInfo.domitor = domitor
    ghoulInfo.years = years
    // Carniçais quase não envelhecem enquanto bebem vitae: a aparência fica para trás da idade real.
    await actor.update({
      'system.headers.domitor': `${domitor.full} (${ghoulInfo.clan.name})`,
      'system.bio.age.trueage': String(age + years),
      'system.bio.age.apparent': String(age),
      'system.bio.dateof.birth': date(chron.year - age - years, rand)
    })
  }

  const purchaseOptions = ghoul ? { ignoreRestrictions: ['ghoulOnly'] } : {}
  // Muitos Defeitos dos arquétipos são só de vampiros; estes, comuns entre mortais, vêm antes do sorteio geral.
  const flawNames = new Set(archetype.flaws.map(([n]) => n))
  const flawPackages = [...archetype.flaws, ...MORTAL_FLAWS.filter(([n]) => !flawNames.has(n))].map(f => [f])
  await buyBudget(actor, permitted, flawPackages, 2, ['flaw'], rand, log, purchaseOptions)
  await buyBudget(actor, permitted, archetype.packages, 7, ['merit', 'background'], rand, log, purchaseOptions)
  await applyDerivedTrackers(actor)
  auditCharacterMortal(actor, { attrs: allAttrs, skills: allSkills, permitted, ghoul, discipline: ghoulInfo?.discipline })

  // Equipamento
  const items = []
  for (const gear of archetype.gear) {
    if (gear.from) {
      const doc = equipment.find(e => e.name === gear.from)
      if (!doc) continue
      const data = copy(doc)
      if (gear.name) data.name = gear.name
      if (gear.qty) data.system.quantity = gear.qty
      items.push(data)
    } else {
      items.push({ name: gear.name, type: 'gear', system: { description: `<p>${escape(T(gear.note ?? ''))}</p>`, quantity: gear.qty ?? 1 } })
    }
  }
  if (items.length) await actor.createEmbeddedDocuments('Item', items)
  const resources = actor.items.find(i => i.type === 'feature' && enName(i) === 'Resources')?.system.points ?? 0

  // Textos
  const merits = featureSummary(actor, false)
  const flaws = featureSummary(actor, true)
  const meritNames = actor.items.filter(i => i.type === 'feature' && i.system.featuretype !== 'flaw' && i.system.points > 0).map(i => `${i.name} ${dots(i.system.points)}`)
  const middle = ghoul
    ? `Há ${ghoulInfo.years} ${ghoulInfo.years === 1 ? 'ano' : 'anos'}, ${pcName.first} serve a ${ghoulInfo.domitor.full}, do clã ${ghoulInfo.clan.name}, que lhe dá o próprio sangue em troca de lealdade. O vitae ${g('[o|a]')} mantém jovem e lhe deu um toque de ${displayLabel(ghoulInfo.discipline)}, mas também ${g('[o|a]')} prende a ${ghoulInfo.domitor.first} por um Laço de Sangue.`
    : `Nos últimos tempos, ${pcName.first} começou a perceber que as noites de ${city} escondem algo que não deveria existir.`
  const bio = [
    `${pcName.first} ${lower(T(archetype.life))}`,
    middle,
    `${meritNames.length ? `Conta com ${meritNames.slice(0, 3).join(', ')}. ` : ''}No momento, quer ${lower(actor.system.headers.desire)}.`
  ]
  const hook = livingText(archetype.hooks, rand, `Alguém próximo de ${pcName.first} esconde um segredo ligado aos Membros.`)
  const notes = [
    `<p><b>Arquétipo:</b> ${escape(archetype.label)}. <b>Tipo de ficha:</b> ${ghoul ? 'Carniçal' : 'Mortal'}.</p>`,
    ghoul ? `<p><b>Domitor:</b> ${escape(ghoulInfo.domitor.full)} (${escape(ghoulInfo.clan.name)}). <b>Disciplina:</b> ${escape(disciplineSummary(actor).join('; '))}.</p>` : '',
    `<p><b>Vantagens:</b> ${escape(merits.join('; ') || 'nenhuma')}.</p>`,
    `<p><b>Defeitos:</b> ${escape(flaws.join('; ') || 'nenhum')}.</p>`
  ].join('')
  await actor.update({
    'system.appearance': `<p>${escape(T(livingText(archetype.appearance, rand, archetype.appearance[0])))}</p>`,
    'system.biography': bio.map(p => `<p>${escape(p)}</p>`).join(''),
    'system.equipment': `<p>Leva consigo: ${escape(items.map(i => i.name).join(', ') || 'pouca coisa')}.</p>`,
    'system.notes': notes,
    'system.privatenotes': `<p><b>Para o Narrador:</b> ${escape(T(hook))}</p><p>Ficha gerada automaticamente (semente <code>${escape(seed)}</code>). Revise com o jogador os Pilares e os ganchos.</p>`,
    [`flags.${ID}.currency`]: RESOURCES_CASH[Math.min(resources, 5)]
  })

  return [
    `Tipo de ficha: ${ghoul ? 'Carniçal' : 'Mortal'}; Arquétipo: ${archetype.label}`,
    `Atributos: ${Object.entries(allAttrs).map(([k, v]) => `${attributeLabel(k)} ${v}`).join(', ')}`,
    `Habilidades: ${Object.entries(allSkills).filter(([, v]) => v).map(([k, v]) => `${displayLabel(k)} ${v}`).join(', ')}`,
    `Vitalidade: ${actor.system.health.max}; Força de Vontade: ${actor.system.willpower.max}; Humanidade: ${actor.system.humanity.value}`,
    `Vantagens: ${merits.join('; ')}`, `Defeitos: ${flaws.join('; ')}`,
    ...(ghoul ? [`Domitor: ${ghoulInfo.domitor.full} (${ghoulInfo.clan.name}); Disciplina: ${disciplineSummary(actor).join('; ')}`] : [])
  ]
}
