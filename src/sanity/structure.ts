import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Ignis Content Manager")
    .items([
      // 1. Home Page (Singleton)
      S.listItem()
        .title("🏠 Home Page")
        .id("homePage")
        .child(
          S.document()
            .schemaType("homePage")
            .documentId("homePage")
            .title("Edit Home Page Content")
        ),

      // 2. About Us Page (Singleton)
      S.listItem()
        .title("📖 About Us Page")
        .id("aboutPage")
        .child(
          S.document()
            .schemaType("aboutPage")
            .documentId("aboutPage")
            .title("Edit About Us Page Content")
        ),

      // 3. Our Team Page
      S.listItem()
        .title("👥 Our Team")
        .id("teamSection")
        .child(
          S.list()
            .title("Our Team Content")
            .items([
              S.listItem()
                .title("📄 Team Page Header")
                .id("teamPage")
                .child(
                  S.document()
                    .schemaType("teamPage")
                    .documentId("teamPage")
                    .title("Edit Team Page Title & Subtitle")
                ),
              S.documentTypeListItem("teamMember").title("👤 Team Members (Add / Edit)"),
            ])
        ),

      // 4. For Schools Page (Singleton)
      S.listItem()
        .title("🏫 For Schools Page")
        .id("forSchoolsPage")
        .child(
          S.document()
            .schemaType("forSchoolsPage")
            .documentId("forSchoolsPage")
            .title("Edit For Schools Page Content")
        ),

      // 5. Impact Page (Singleton)
      S.listItem()
        .title("📊 Impact Page")
        .id("impactPage")
        .child(
          S.document()
            .schemaType("impactPage")
            .documentId("impactPage")
            .title("Edit Impact Page Content")
        ),

      // 6. CSR Support Page (Singleton)
      S.listItem()
        .title("🤝 CSR Support Page")
        .id("csrPage")
        .child(
          S.document()
            .schemaType("csrPage")
            .documentId("csrPage")
            .title("Edit CSR Support Page Content")
        ),

      S.divider(),

      // 7. Site Settings & Footer (Singleton)
      S.listItem()
        .title("⚙️ Site Settings & Footer")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Edit Brand, Contact & Footer")
        ),
    ]);

