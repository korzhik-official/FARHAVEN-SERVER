// Shift + use is a text locator; ordinary use stays in Cataclysm.
// One native search, only on explicit request; never creates a structure or a boss.
var FarhavenEyeTag = Java.loadClass('net.minecraft.tags.TagKey')
var FarhavenEyeRegistries = Java.loadClass('net.minecraft.core.registries.Registries')
var FarhavenEyeLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
var FarhavenEyeText = Java.loadClass('net.minecraft.network.chat.Component')
var FarhavenEyeTargets = {
  "cataclysm:monstrous_eye": {
    "dimension": "minecraft:the_nether",
    "tag": "cataclysm:eye_of_monstrous_located",
    "structure": "soul_black_smith"
  },
  "cataclysm:mech_eye": {
    "dimension": "minecraft:overworld",
    "tag": "cataclysm:eye_of_mech_located",
    "structure": "ancient_factory"
  },
  "cataclysm:void_eye": {
    "dimension": "minecraft:the_end",
    "tag": "cataclysm:eye_of_ruined_located",
    "structure": "ruined_citadel"
  },
  "cataclysm:flame_eye": {
    "dimension": "minecraft:the_nether",
    "tag": "cataclysm:eye_of_flame_located",
    "structure": "burning_arena"
  },
  "cataclysm:abyss_eye": {
    "dimension": "minecraft:overworld",
    "tag": "cataclysm:eye_of_abyss_located",
    "structure": "sunken_city"
  },
  "cataclysm:desert_eye": {
    "dimension": "minecraft:overworld",
    "tag": "cataclysm:eye_of_desert_located",
    "structure": "cursed_pyramid"
  },
  "cataclysm:cursed_eye": {
    "dimension": "minecraft:overworld",
    "tag": "cataclysm:eye_of_curse_located",
    "structure": "frosted_prison"
  },
  "cataclysm:storm_eye": {
    "dimension": "minecraft:overworld",
    "tag": "cataclysm:eye_of_storm_located",
    "structure": "acropolis"
  }
}
var FarhavenEyeLastSearch = {}

Object.keys(FarhavenEyeTargets).forEach(function (itemId) {
  var target = FarhavenEyeTargets[itemId]
  ItemEvents.rightClicked(itemId, function (event) {
    var player = event.player
    var level = player.level()
    if (level.isClientSide() || !player.isShiftKeyDown()) return
    farhavenLocateEye(player, level, target)
    // KubeJS cancel throws EventExit: it must be the last operation.
    event.cancel()
  })
})

function farhavenLocateEye(player, level, target) {
    var dimName = FarhavenEyeText.translatable('farhaven.eye.dimension.' + target.dimension.split(':')[1])
    if (String(level.dimension().location()) !== target.dimension) {
      player.sendSystemMessage(FarhavenEyeText.translatable('farhaven.eye.wrong_dimension', dimName))
      return
    }
    var key = String(player.uuid)
    var now = level.getGameTime()
    var previous = FarhavenEyeLastSearch[key]
    // Also tolerate a world clock moving backwards after a restart/dimension change.
    if (previous !== undefined && now >= previous && now - previous < 200) {
      player.sendSystemMessage(FarhavenEyeText.translatable('farhaven.eye.wait'))
      return
    }
    FarhavenEyeLastSearch[key] = now
    var tag = FarhavenEyeTag.create(FarhavenEyeRegistries.STRUCTURE, FarhavenEyeLocation.parse(target.tag))
    var name = FarhavenEyeText.translatable('farhaven.eye.target.' + target.structure)
    var registry = level.registryAccess().registryOrThrow(FarhavenEyeRegistries.STRUCTURE)
    if (registry.getTag(tag).isEmpty() || registry.getTag(tag).get().size() === 0) {
      player.sendSystemMessage(FarhavenEyeText.translatable('farhaven.eye.missing_tag', name))
      return
    }
    // Same radius and skipKnownStructures flag as DungeonEyeItem.use in Cataclysm 3.33.
    // This radius is in structure-placement search steps, not a fixed block distance.
    var pos = level.findNearestMapStructure(tag, player.blockPosition(), 100, false)
    if (pos === null) {
      player.sendSystemMessage(FarhavenEyeText.translatable('farhaven.eye.not_found', name, dimName))
      return
    }
    player.sendSystemMessage(FarhavenEyeText.translatable('farhaven.eye.found', name,
      String(pos.getX()), String(pos.getZ()), dimName))
}
