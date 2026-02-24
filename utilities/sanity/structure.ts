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
                .title('Events')
                .icon(() => '📅')
                .child(S.documentTypeList('seoEvent').title('Event Entities')),
              S.listItem()
                .title('FAQs')
                .icon(() => '❓')
                .child(S.documentTypeList('seoFaq').title('FAQ Entities')),
              S.listItem()
                .title('Jobs')
                .icon(() => '📢')
                .child(S.documentTypeList('seoJob').title('Job Entities')),
              S.listItem()
                .title('Locations')
                .icon(() => '📍')
                .child(
                  S.documentTypeList('seoLocation').title('Location Entities')
                ),
              S.listItem()
                .title('People')
                .icon(() => '👤')
                .child(
                  S.documentTypeList('seoPerson').title('People Entities')
                ),
              S.listItem()
                .title('Products')
                .icon(() => '📦')
                .child(
                  S.documentTypeList('seoProduct').title('Product Entities')
                ),
              S.listItem()
                .title('Projects')
                .icon(() => '🎨')
                .child(
                  S.documentTypeList('seoProject').title('Project Entities')
                ),
              S.listItem()
                .title('Reviews')
                .icon(() => '⭐')
                .child(
                  S.documentTypeList('seoReview').title('Review Entities')
                ),
              S.listItem()
                .title('Services')
                .icon(() => '💼')
                .child(
                  S.documentTypeList('seoService').title('Service Entities')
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
            'seoFaq',
            'seoReview',
            'seoEvent',
            'seoProject',
            'seoJob',
            'seoProduct',
            'media.tag'
          ].includes(item.getId()!)
      )
    ])
