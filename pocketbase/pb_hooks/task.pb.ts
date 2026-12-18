// pb_hooks/tasks.pb.js
routerAdd("POST", "/api/tasks/create_or_update", (e) => {
  if (!e.auth?.getBool("isMentor")) {
    return e.forbiddenError("Только для менторов",{})
  }

  const body = e.requestInfo().body
  const kim = Number(body.kim)
  if (!kim) return e.badRequestError("kim обязателен",{})

  let record
  try {
    record = $app.findFirstRecordByFilter("Task", "kim = {:kim}", { kim })
  } catch {
    record = new Record($app.findCollectionByNameOrId("Task"))
    record.set("kim", kim)
  }

  record.set("description", body.description ?? "")
  record.set("comment", body.comment ?? "")
  $app.save(record)

  return e.json(200, record)
}, $apis.requireAuth("users"))