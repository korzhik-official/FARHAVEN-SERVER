// Обычные деревенские жители могут собирать еду и обрабатывать свои грядки.
// Общее правило mobGriefing и поведение остальных существ не изменяются.
// Высокий приоритет оставляет другим модам возможность применить защиту участка.
const $PLVillagerFoodEntity = Java.loadClass('net.minecraft.world.entity.npc.Villager')
const $PLVillagerFoodPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent(
    $PLVillagerFoodPriority.HIGHEST,
    'net.neoforged.neoforge.event.entity.EntityMobGriefingEvent',
    event => {
        if (event.getEntity() instanceof $PLVillagerFoodEntity) {
            event.setCanGrief(true)
        }
    }
)

console.info('[Farhaven] Жителям разрешён сбор еды; общее правило mobGriefing сохранено.')
