// Remove only unfinished entries; no registry IDs or saved items are deleted.
StartupEvents.modifyCreativeTab('smallships:smallships.creative_mode_tab', event => { event.remove('smallships:aether_skyroot_cog') })
StartupEvents.modifyCreativeTab('magistuarmory:armor_decorations', event => { event.remove('magistuarmory:cat_ears_decoration') })
StartupEvents.modifyCreativeTab('aether:equipment_and_utilities', event => { event.remove('deep_aether:magnetic_staff') })
