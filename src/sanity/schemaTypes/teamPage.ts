import { defineField, defineType } from "sanity";

export const teamPageType = defineType({
  name: "teamPage",
  title: "Team Page Header",
  type: "document",
  fields: [
    defineField({
      name: "heading",
      title: "Page Main Title",
      type: "string",
      description: "The main title displayed at the top of the team page",
      initialValue: "The Ignis Team",
    }),
    defineField({
      name: "subheading",
      title: "Tagline / Subtitle",
      type: "string",
      description: "Italic tagline underneath the title",
      initialValue: "One team – One mission.",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Meta Description",
      type: "text",
      rows: 2,
      description: "Appears in Google search results for the team page",
      initialValue:
        "Meet the educators, leaders, and field directors working across schools and communities at Ignis Careers.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Team Page Header & SEO",
        subtitle: "Title and tagline above the team cards",
      };
    },
  },
});

