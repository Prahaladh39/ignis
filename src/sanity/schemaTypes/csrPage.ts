import { defineField, defineType } from "sanity";

export const csrPageType = defineType({
  name: "csrPage",
  title: "CSR Support Page",
  type: "document",
  groups: [
    { name: "header", title: "1. Header & Lead" },
    { name: "fellows", title: "2. Rural Teacher Fellows" },
    { name: "girls", title: "3. Girls Life Skills" },
    { name: "research", title: "4. Research Capacity" },
    { name: "cta", title: "5. CSR Partnership CTA" },
  ],
  fields: [
    // Header
    defineField({
      name: "heroTitle",
      title: "Page Main Heading",
      type: "string",
      group: "header",
      initialValue: "CSR Support & Partnerships",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Lead Paragraph",
      type: "text",
      rows: 4,
      group: "header",
      initialValue:
        "Partner with Ignis through Corporate Social Responsibility (CSR) initiatives to build foundational life skills, language proficiency, and student agency across underserved communities in India.",
    }),

    // Fellows
    defineField({
      name: "fellowsHeading",
      title: "Rural Teacher Fellows Heading",
      type: "string",
      group: "fellows",
      initialValue: "Rural Teacher Fellows Programme",
    }),
    defineField({
      name: "fellowsDescription",
      title: "Rural Teacher Fellows Description",
      type: "text",
      rows: 4,
      group: "fellows",
      initialValue:
        "Developing local youth as passionate community educators who bring interactive pedagogy and English proficiency into rural government and low-cost private classrooms.",
    }),

    // Girls
    defineField({
      name: "girlsHeading",
      title: "Life Skills for Girls Heading",
      type: "string",
      group: "girls",
      initialValue: "Life Skills & Agency for Adolescent Girls",
    }),
    defineField({
      name: "girlsDescription",
      title: "Life Skills for Girls Description",
      type: "text",
      rows: 4,
      group: "girls",
      initialValue:
        "Ignis Careers has developed a 3-level programme appropriate for girls aged 13 to 18, integrating life skills with legal rights, reproductive health awareness, and career opportunities to empower girls to negotiate skewed gender dynamics.",
    }),

    // Research
    defineField({
      name: "researchHeading",
      title: "Research & Capacity Building Heading",
      type: "string",
      group: "research",
      initialValue: "Research & Pedagogical Capacity",
    }),
    defineField({
      name: "researchDescription",
      title: "Research & Capacity Description",
      type: "text",
      rows: 4,
      group: "research",
      initialValue:
        "Ongoing fieldwork, assessment benchmarks, and teacher coaching modules designed to continually improve classroom efficacy in diverse linguistic landscapes.",
    }),

    // CTA
    defineField({
      name: "ctaTitle",
      title: "CSR Partnership CTA Title",
      type: "string",
      group: "cta",
      initialValue: "Design a High-Impact CSR Initiative with Us",
    }),
    defineField({
      name: "ctaDescription",
      title: "CSR Partnership CTA Description",
      type: "text",
      rows: 3,
      group: "cta",
      initialValue:
        "We co-design end-to-end education interventions with rigorous reporting, monitoring frameworks, and visible community impact.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "CSR Support Page Content",
        subtitle: "Rural Fellows, Girls' Life Skills, and CSR Partnership CTAs",
      };
    },
  },
});

