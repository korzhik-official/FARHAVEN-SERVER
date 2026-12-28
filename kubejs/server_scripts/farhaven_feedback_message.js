// Show one feedback reminder after each player login.
var FarhavenFeedbackText = Java.loadClass('net.minecraft.network.chat.Component')

PlayerEvents.loggedIn(event => {
    event.player.sendSystemMessage(FarhavenFeedbackText.literal(
        '§6[Farhaven] §fЕсли вы нашли баги или недочёты, напишите автору: §bhttps://t.me/Prosto_ie_vce'
    ))
})
