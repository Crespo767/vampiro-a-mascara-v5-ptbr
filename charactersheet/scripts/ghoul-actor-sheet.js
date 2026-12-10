// Extends wod5e's real GhoulActorSheet (same "layer on top, don't replace"
// approach as vampire-actor-sheet.js). Ghoul's own PARTS/tabs are already
// near-identical to Vampire's (Stats/Experience/Disciplines/Features/
// Equipment/Biography/Notepad/Settings vs. Vampire's same set plus Blood-
// specific fields) - GhoulActorSheet.DEFAULT_OPTIONS even ships the
// 'vampire' CSS class already, so vtm5e-charactersheet.css's existing
// .actor.sheet.vampire rules apply here with zero changes.
import { GhoulActorSheet } from '/systems/wod5e/system/actor/vtm/ghoul-actor-sheet.js'
import {
  prepareDisciplinesFlatContext,
  prepareMeritsFlawsContext,
  prepareEquipmentSheetContext,
  decorateStatsTooltips,
  onToggleExpandRow,
  onEquipItemSlot
} from './shared-context.js'
import { onCreateCondition, onSearchConditions, withConditionDrop } from './condition-picker.js'
import { onOpenEquipmentCompendium, onOpenMeritsFlawsCompendium } from './compendium-picker.js'
import { onOpenDisciplineCompendium, onShowDiscipline } from './discipline-controls.js'
import { withLocalizedSheetRefresh } from './sheet-refresh.js'
import { onEditHumanity, withHeaderDamageTracks } from './header-tracks.js'
import { onRecordExperience, onRemoveExperienceEntry, prepareExperienceSheetContext } from './experience-controls.js'

const MODULE_ID = 'vampiro-a-mascara-v5-ptbr'

export class CharacterSheetGhoulActorSheet extends withHeaderDamageTracks(withLocalizedSheetRefresh(withConditionDrop(GhoulActorSheet))) {
  static DEFAULT_OPTIONS = {
    // wod5e's own GhoulActorSheet only tags itself 'vampire' (no separate
    // 'ghoul' class) - it never needed to distinguish itself from a true
    // Vampire sheet visually. Adding 'ghoul' here gives the CSS something to
    // hook the type-banner's distinct color to (see .actor.sheet.vampire.ghoul
    // .sheet-banner in vtm5e-charactersheet.css).
    classes: ['wod5e', 'actor', 'sheet', 'vampire', 'ghoul'],
    position: { width: 1100, height: 900 },
    actions: {
      editHumanity: onEditHumanity,
      addExperience: onRecordExperience,
      removeExperience: onRemoveExperienceEntry,
      searchConditions: onSearchConditions,
      openMeritsFlawsCompendium: onOpenMeritsFlawsCompendium,
      openEquipmentCompendium: onOpenEquipmentCompendium,
      showDiscipline: onShowDiscipline,
      openDisciplineCompendium: onOpenDisciplineCompendium,
      createCondition: onCreateCondition,
      toggleExpandRow: onToggleExpandRow,
      equipItemSlot: onEquipItemSlot,
    }
  }

  static PARTS = (() => {
    // Settings dropped entirely, matching the Vampire sheet's call.
    const { settings, ...parts } = GhoulActorSheet.PARTS

    return {
      ...parts,
      header: {
        template: `modules/${MODULE_ID}/charactersheet/templates/ghoul-sheet-header.hbs`
      },
      tabs: {
        template: `modules/${MODULE_ID}/charactersheet/templates/tab-navigation.hbs`
      },
      stats: {
        template: `modules/${MODULE_ID}/charactersheet/templates/attributes-skills.hbs`
      },
      disciplines: {
        template: `modules/${MODULE_ID}/charactersheet/templates/disciplines.hbs`
      },
      features: {
        template: `modules/${MODULE_ID}/charactersheet/templates/merits-flaws.hbs`
      },
      biography: {
        template: `modules/${MODULE_ID}/charactersheet/templates/concept-lore-simple.hbs`
      },
      equipment: {
        template: `modules/${MODULE_ID}/charactersheet/templates/equipment.hbs`
      },
      experience: {
        template: `modules/${MODULE_ID}/charactersheet/templates/experience.hbs`
      }
    }
  })()

  tabs = {
    stats: {
      id: 'stats',
      group: 'primary',
      title: 'Atributos e Habilidades',
      icon: '<i class="fa-regular fa-chart-line"></i>'
    },
    disciplines: {
      id: 'disciplines',
      group: 'primary',
      title: 'Disciplinas',
      icon: '<span class="wod5e-symbol">b</span>'
    },
    features: {
      id: 'features',
      group: 'primary',
      title: 'Vantagens e Defeitos',
      icon: '<i class="fas fa-gem"></i>'
    },
    biography: {
      id: 'biography',
      group: 'primary',
      title: 'Conceito e História',
      icon: '<i class="fas fa-id-card"></i>'
    },
    equipment: {
      id: 'equipment',
      group: 'primary',
      title: 'Equipamento',
      icon: '<i class="fa-solid fa-toolbox"></i>'
    },
    experience: {
      id: 'experience',
      group: 'primary',
      title: 'Experiência',
      icon: '<i class="fa-solid fa-file-contract"></i>'
    },
    notepad: {
      id: 'notepad',
      group: 'primary',
      title: 'Notas',
      icon: '<i class="fas fa-sticky-note"></i>'
    }
  }

  async _preparePartContext (partId, context, options) {
    context = { ...(await super._preparePartContext(partId, context, options)) }

    switch (partId) {
      case 'header':
        return this.prepareHeaderContext(context, this.actor)
      case 'stats':
        return decorateStatsTooltips(context, this.isEditable, this.actor)
      case 'disciplines':
        context.canEditDisciplines = this.isEditable
        return prepareDisciplinesFlatContext(context)
      case 'features':
        return prepareMeritsFlawsContext(context, this.actor, this.isEditable)
      case 'biography':
        return this.prepareConceptLoreContext(context, this.actor)
      case 'equipment':
        return prepareEquipmentSheetContext(context, this.actor, this.isEditable)
      case 'experience':
        return prepareExperienceSheetContext(context, this.isEditable)
    }

    return context
  }

  prepareHeaderContext (context, actor) {
    context.domitor = actor.system.headers.domitor

    return context
  }

  async prepareConceptLoreContext (context, actor) {
    const actorHeaders = actor.system.headers

    context.concept = actorHeaders.concept
    context.chronicle = actorHeaders.chronicle
    context.ambition = actorHeaders.ambition
    context.desire = actorHeaders.desire
    context.tenets = actorHeaders.tenets
    context.enrichedTenets = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      actorHeaders.tenets
    )
    context.touchstones = actorHeaders.touchstones
    context.enrichedTouchstones = await foundry.applications.ux.TextEditor.implementation.enrichHTML(
      actorHeaders.touchstones
    )

    return context
  }
}
