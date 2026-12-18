/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  // Создаём Auth-коллекцию для учеников
  const collection = new Collection({
    name: "mentors",
    type: "auth", // тип auth даёт логин, пароль, токены и т.д.
    // Правила доступа (API Rules)
    listRule: "@request.auth.id != ''", // только авторизованные видят список
    viewRule: "@request.auth.id != ''", // только авторизованные видят записи
    createRule: "@request.auth.id != ''", // только авторизованные создают (для админа)
    updateRule: "@request.auth.id = id", // ученик меняет только себя
    deleteRule: null, // удалять могут только суперпользователи (админ)
    // Дополнительные поля поверх встроенных auth-полей
    fields: [
      {
        name: "username",
        type: "text",
        required: true,
        unique: true,
        min: 3,
        max: 15,
      },
      {
        name: "name",
        type: "text",
        required: true,
        min: 3,
        max: 15,
      },
      {
        name: "surname",
        type: "text",
        required: true,
        min: 3,
        max: 25,
      }
    ],
  })

  // Включаем username как поле для входа (identity field)
  collection.authOptions = {
    ...collection.authOptions,
    identityFields: ["username"], // можно добавить и "email", если нужно
    passwordAuth: {
      enabled: true,
    },
  }

  return app.save(collection)
}, (app) => {
  // Откат миграции: удаляем коллекцию
  const collection = app.findCollectionByNameOrId("mentors")
  return app.delete(collection)
})