/// <reference path="../pb_data/types.d.ts" />
migrate(
  (app) => {
    const collection = app.findCollectionByNameOrId('t_site_settings')
    collection.fields.add(
      new FileField({
        name: 'ticket_logo_dark',
        maxSelect: 1,
        maxSize: 10 * 1024 * 1024,
        mimeTypes: ['image/jpeg', 'image/png', 'image/svg+xml'],
      }),
    )
    return app.save(collection)
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('t_site_settings')
    collection.fields.removeByName('ticket_logo_dark')
    return app.save(collection)
  },
)
