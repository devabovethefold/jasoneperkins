import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Primary Content: Pages
      S.listItem()
        .title('Pages')
        .icon(() => '📄')
        .child(S.documentTypeList('page').title('Pages')),

      S.divider(),

      // Configuration Folder: SEO & Settings
      S.listItem()
        .title('SEO & Settings')
        .icon(() => '⚙️')
        .child(
          S.list()
            .title('SEO & Settings')
            .items([
              // Singleton Identity document
              S.listItem()
                .title('Global Identity')
                .icon(() => '🏢')
                .child(
                  S.document()
                    .schemaType('identity')
                    .documentId('identity')
                    .title('Global Identity')
                ),

              S.divider(),

              // Reusable SEO Entities
              S.listItem()
                .title('People')
                .icon(() => '👤')
                .child(
                  S.documentTypeList('seoPerson').title('People Entities')
                ),
              S.listItem()
                .title('Services')
                .icon(() => '💼')
                .child(
                  S.documentTypeList('seoService').title('Service Entities')
                ),
              S.listItem()
                .title('Locations')
                .icon(() => '📍')
                .child(
                  S.documentTypeList('seoLocation').title('Location Entities')
                )
            ])
        ),

      S.divider(),

      // Custom filter to hide these specific items from any other automatic lists if needed
      ...S.documentTypeListItems().filter(
        (item) =>
          ![
            'page',
            'identity',
            'seoPerson',
            'seoService',
            'seoLocation',
            'media.tag'
          ].includes(item.getId()!)
      )
    ])
