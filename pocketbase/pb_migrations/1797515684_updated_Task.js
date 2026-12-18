/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3577811883")

  // update collection data
  unmarshal({
    "createRule": "@request.auth.isMentor = true",
    "deleteRule": "@request.auth.isMentor = true",
    "updateRule": "@request.auth.isMentor = true",
    "viewRule": ""
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3577811883")

  // update collection data
  unmarshal({
    "createRule": null,
    "deleteRule": null,
    "updateRule": null,
    "viewRule": null
  }, collection)

  return app.save(collection)
})
