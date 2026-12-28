// Keep unfinished items out of recipe search and survival crafting. Existing stacks are not deleted.
var FarhavenUnfinishedItems = ["smallships:aether_skyroot_cog", "deep_aether:magnetic_staff", "magistuarmory:cat_ears_decoration"]
RecipeViewerEvents.removeEntries('item', event => {
  FarhavenUnfinishedItems.forEach(id => event.remove(id))
})
ServerEvents.recipes(event => {
  FarhavenUnfinishedItems.forEach(id => event.remove({output: id}))
})
