/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  // 1. Удаляем дефолтную users, если она существует
  try {
    const existing = app.findCollectionByNameOrId("users")
    app.delete(existing)
  } catch (e) {
    // Коллекции нет — ничего страшного, создадим новую
  }

  // 2. Создаём свою users с нужными полями
  const collection = new Collection({
    name: "users",
    type: "auth",
    listRule : "@request.auth.id != '' && @request.auth.isMentor = true",

 //   listRule: "@request.body.isMentor == true",

       viewRule: "id = @request.body.id || @request.body.isMentor:changed  = true",
    createRule: "",
    updateRule: "id = @request.auth.id || @request.body.isMentor:changed = true",
    deleteRule: null,
        fields: [
      { name: "username", type: "text", required: true, unique: true, min: 5, max: 12, pattern: "^[A-Za-z0-9]+$" },
      { name: "name",     type: "text", required: true, min: 3, max: 15, pattern: "^[А-Яа-яЁё]+$" },
      { name: "surname",  type: "text", required: true, min: 3, max: 15, pattern: "^[А-Яа-яЁё]+$" },
      { name: "isMentor", type: "bool" },
    ],
    passwordAuth: {
      enabled: true,
      identityFields: ["username"] // вход только по username
    },

  })

    collection.addIndex("idx_users_username", true, "`username`", "") 

  // 3. Первое сохранение — нужно, чтобы получить collection.id
  //    для самоссылки mentor → users
  app.save(collection)

  // 4. Email делаем необязательным (логин у нас по username)
  const emailField = collection.fields.getByName("email")
  if (emailField) {
    emailField.required = false
    emailField.setHidden();
  }

  // 5. Добавляем поле mentor (связь на себя)
  collection.fields.add(new Field({
    name: "mentor",
    type: "relation",
    required: false,
    collectionId: collection.id,
    maxSelect: 1,
  }))


  // 7. Финальное сохранение со всеми полями
  return app.save(collection)
}, (app) => {
  try {
    return app.delete(app.findCollectionByNameOrId("users"))
  } catch (e) {}
})