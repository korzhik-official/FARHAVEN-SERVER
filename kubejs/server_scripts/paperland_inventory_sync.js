// Send the authoritative inventory after Silent Gear's definition packets.
// This also repairs the initial client view for friends with the original mod.
// No items, materials, durability, enchantments, slots or player saves are edited.
var FarhavenInventoryUUID = Java.loadClass('java.util.UUID')

PlayerEvents.loggedIn(event => {
    var playerId = FarhavenInventoryUUID.fromString(String(event.player.uuid))
    var server = event.server
    event.server.scheduleInTicks(100, task => {
        var player = server.getPlayerList().getPlayer(playerId)
        if (player != null) {
            player.inventoryMenu.broadcastFullState()
            console.info('[Farhaven] Повторная синхронизация инвентаря после входа: ' + player.username)
        }
    })
})
