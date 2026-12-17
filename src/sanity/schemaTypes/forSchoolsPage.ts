import { defineField, defineType } from "sanity";

export const forSchoolsPageType = defineType({
  name: "forSchoolsPage",
  title: "For Schools Page",
  type: "document",
  groups: [
    { name: "hero", title: "1. Header & Overview" },
    { name: "elsl", title: "2. English & Life Skills Lab" },
    { name: "stem", title: "3. STEM Labs" },
    { name: "career", title: "4. Career Awareness" },
    { name: "inquiry", title: "5. School Inquiry Form" },
  ],
  fields: [
    // Hero & Overview
    defineField({
      name: "heroTitle",
      title: "Hero Headline",
      type: "string",
      group: "hero",
      initialValue: "Ignis for Schools",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Hero Tagline / Subtitle",
      type: "text",
      rows: 3,
      group: "hero",
      initialValue:
        "Comprehensive school partnerships aimed at imparting English and Life Skills to students and creating a culture of joyful learning in schools.",
    }),

    // ELSL
    defineField({
      name: "elslHeading",
      title: "ELSL Main Title",
      type: "string",
      group: "elsl",
      initialValue: "English and Life Skills Lab (ELSL)",
    }),
    defineField({
      name: "elslBadge",
      title: "ELSL Badge / Tag",
      type: "string",
      group: "elsl",
      initialValue: "Flagship School Programme",
    }),
    defineField({
      name: "elslParagraph1",
      title: "ELSL Description Paragraph 1",
      type: "text",
      rows: 4,
      group: "elsl",
      initialValue:
        "This is Ignis Careers' flagship product. It is a comprehensive school partnership aimed at imparting English and Life Skills to students and creating a culture of joyful learning in schools.",
    }),
    defineField({
      name: "elslParagraph2",
      title: "ELSL Description Paragraph 2",
      type: "text",
      rows: 4,
      group: "elsl",
      initialValue:
        "The integrated Life Skills component covers Problem Solving, Decision Making, Creative Thinking, Critical Thinking, Self Awareness, Empathy, Interpersonal Relationship, Good Communication, and Emotional Balance, as recommended by WHO and UNICEF.",
    }),

    // STEM Labs
    defineField({
      name: "stemHeading",
      title: "STEM Labs Title",
      type: "string",
      group: "stem",
      initialValue: "STEM Labs & Experiential Science",
    }),
    defineField({
      name: "stemDescription",
      title: "STEM Labs Description",
      type: "text",
      rows: 4,
      group: "stem",
      initialValue:
        "Hands-on scientific inquiry modules that shift students away from blackboard memorization into real-world experimentation, discovery, and practical problem-solving.",
    }),

    // Career Awareness
    defineField({
      name: "careerHeading",
      title: "Career Awareness Title",
      type: "string",
      group: "career",
      initialValue: "Ignis Career Awareness Program",
    }),
    defineField({
      name: "careerDescription",
      title: "Career Awareness Description",
      type: "text",
      rows: 4,
      group: "career",
      initialValue:
        "Helping students in grades 8 to 12 discover their strengths, understand diverse modern career pathways, and make self-directed decisions about higher education.",
    }),

    // Inquiry
    defineField({
      name: "inquiryHeading",
      title: "Inquiry Form Heading",
      type: "string",
      group: "inquiry",
      initialValue: "Partner with Ignis in Your School",
    }),
    defineField({
      name: "inquirySubtitle",
      title: "Inquiry Form Subtitle",
      type: "text",
      rows: 2,
      group: "inquiry",
      initialValue:
        "Connect with our academic directors to schedule a demonstration or discussion for your school.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "For Schools Page Content",
        subtitle: "ELSL, STEM, Career Awareness, and School Partnerships",
      };
    },
  },
});

