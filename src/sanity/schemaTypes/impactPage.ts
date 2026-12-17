import { defineField, defineType } from "sanity";

export const impactPageType = defineType({
  name: "impactPage",
  title: "Impact Page",
  type: "document",
  groups: [
    { name: "header", title: "1. Header & Hero" },
    { name: "stats", title: "2. Key Impact Metrics" },
    { name: "stories", title: "3. Outcomes & Evidence" },
  ],
  fields: [
    // Header
    defineField({
      name: "heroTitle",
      title: "Hero Title",
      type: "string",
      group: "header",
      initialValue: "Impact & Evidence",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Subtitle",
      type: "text",
      rows: 2,
      group: "header",
      initialValue:
        "Ten years of data-driven classroom transformation across rural and affordable private schools in India.",
    }),

    // Stats
    defineField({
      name: "stat1Number",
      title: "Metric 1 Number",
      type: "string",
      group: "stats",
      initialValue: "100,000+",
    }),
    defineField({
      name: "stat1Label",
      title: "Metric 1 Label",
      type: "string",
      group: "stats",
      initialValue: "Children Reached with Active Life Skills",
    }),
    defineField({
      name: "stat2Number",
      title: "Metric 2 Number",
      type: "string",
      group: "stats",
      initialValue: "1,500+",
    }),
    defineField({
      name: "stat2Label",
      title: "Metric 2 Label",
      type: "string",
      group: "stats",
      initialValue: "Teachers Mentored & Certified",
    }),
    defineField({
      name: "stat3Number",
      title: "Metric 3 Number",
      type: "string",
      group: "stats",
      initialValue: "1,500+",
    }),
    defineField({
      name: "stat3Label",
      title: "Metric 3 Label",
      type: "string",
      group: "stats",
      initialValue: "Partner Schools Transformed",
    }),
    defineField({
      name: "stat4Number",
      title: "Metric 4 Number",
      type: "string",
      group: "stats",
      initialValue: "90%",
    }),
    defineField({
      name: "stat4Label",
      title: "Metric 4 Label",
      type: "string",
      group: "stats",
      initialValue: "Higher Education Transition in Target Villages",
    }),

    // Outcomes
    defineField({
      name: "outcomesTitle",
      title: "Outcomes Section Heading",
      type: "string",
      group: "stories",
      initialValue: "Measurable Shifts in Classroom Culture",
    }),
    defineField({
      name: "outcomesParagraph",
      title: "Outcomes Description",
      type: "text",
      rows: 4,
      group: "stories",
      initialValue:
        "Independent assessments demonstrate marked improvement in oral English fluency, critical thinking, girl student retention, and teacher confidence in child-centric facilitation.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Impact Page Content",
        subtitle: "Key figures, outcomes, and assessment evidence",
      };
    },
  },
});

