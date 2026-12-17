import { defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  groups: [
    { name: "hero", title: "1. Hero Section" },
    { name: "metrics", title: "2. Key Stats & Numbers" },
    { name: "futureAction", title: "3. Future Action / Mission" },
    { name: "usp", title: "4. Why Ignis (Core Values)" },
    { name: "cta", title: "5. Final Call to Action" },
  ],
  fields: [
    // Hero Group
    defineField({
      name: "heroBadge",
      title: "Hero Small Badge",
      type: "string",
      group: "hero",
      description: "Small tag above headline (e.g. 'Education & Life Skills Organisation')",
      initialValue: "Education & Life Skills Organisation",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Main Headline",
      type: "string",
      group: "hero",
      description: "The primary bold title on the home page",
      initialValue: "Learning that gives young people the confidence to act.",
    }),
    defineField({
      name: "heroLeadText",
      title: "Hero Lead Paragraph",
      type: "text",
      rows: 4,
      group: "hero",
      description: "Introduction paragraph explaining Ignis Careers",
      initialValue:
        "Ignis Careers is an education and life skills organisation. We integrate Life Skills into school curricula — co-designing and scaling participatory learning programmes alongside non-profit organisations, CSR foundations, and government school systems to build real agency, voice, and problem-solving capabilities in underserved learners.",
    }),
    defineField({
      name: "heroPrimaryCtaText",
      title: "Hero Primary Button Text",
      type: "string",
      group: "hero",
      initialValue: "For Schools",
    }),
    defineField({
      name: "heroPrimaryCtaLink",
      title: "Hero Primary Button Link",
      type: "string",
      group: "hero",
      initialValue: "/for-schools",
    }),
    defineField({
      name: "heroSecondaryCtaText",
      title: "Hero Secondary Button Text",
      type: "string",
      group: "hero",
      initialValue: "CSR & Partnerships",
    }),
    defineField({
      name: "heroSecondaryCtaLink",
      title: "Hero Secondary Button Link",
      type: "string",
      group: "hero",
      initialValue: "/csr-support",
    }),

    // Metrics Group
    defineField({
      name: "stat1Value",
      title: "Stat 1 Number",
      type: "string",
      group: "metrics",
      initialValue: "100,000+",
    }),
    defineField({
      name: "stat1Label",
      title: "Stat 1 Label",
      type: "string",
      group: "metrics",
      initialValue: "Students Reached",
    }),
    defineField({
      name: "stat2Value",
      title: "Stat 2 Number",
      type: "string",
      group: "metrics",
      initialValue: "1,500+",
    }),
    defineField({
      name: "stat2Label",
      title: "Stat 2 Label",
      type: "string",
      group: "metrics",
      initialValue: "Teachers Trained",
    }),
    defineField({
      name: "stat3Value",
      title: "Stat 3 Number",
      type: "string",
      group: "metrics",
      initialValue: "1,500+",
    }),
    defineField({
      name: "stat3Label",
      title: "Stat 3 Label",
      type: "string",
      group: "metrics",
      initialValue: "Schools Transformed",
    }),
    defineField({
      name: "stat4Value",
      title: "Stat 4 Number",
      type: "string",
      group: "metrics",
      initialValue: "25+",
    }),
    defineField({
      name: "stat4Label",
      title: "Stat 4 Label",
      type: "string",
      group: "metrics",
      initialValue: "Districts Across India",
    }),

    // Future Action
    defineField({
      name: "futureActionHeading",
      title: "Future Action Heading",
      type: "string",
      group: "futureAction",
      initialValue: "Can education help young people shape their own futures?",
    }),
    defineField({
      name: "futureActionSubheading",
      title: "Future Action Sub-heading / Italic Tag",
      type: "string",
      group: "futureAction",
      initialValue: "From passive schooling to purposeful agency",
    }),
    defineField({
      name: "futureActionParagraph1",
      title: "Future Action Paragraph 1",
      type: "text",
      rows: 3,
      group: "futureAction",
      initialValue:
        "When young people learn English not merely for examinations but to express identity, speak up, and solve local challenges, education becomes a catalyst for generational change.",
    }),
    defineField({
      name: "futureActionParagraph2",
      title: "Future Action Paragraph 2",
      type: "text",
      rows: 3,
      group: "futureAction",
      initialValue:
        "Over the last decade, our contextualized learning labs have transformed rote-heavy classrooms into vibrant spaces of critical enquiry, teamwork, and lifelong confidence.",
    }),

    // Core Values / USP
    defineField({
      name: "uspHeading",
      title: "Why Ignis Section Heading",
      type: "string",
      group: "usp",
      initialValue: "Why Ignis Careers",
    }),
    defineField({
      name: "uspSubheading",
      title: "Why Ignis Subtitle",
      type: "string",
      group: "usp",
      initialValue: "Transforming learning at the grassroots level with proven pedagogy",
    }),

    // Final CTA
    defineField({
      name: "ctaTitle",
      title: "Bottom CTA Title",
      type: "string",
      group: "cta",
      initialValue: "Ready to partner with Ignis Careers?",
    }),
    defineField({
      name: "ctaSubtitle",
      title: "Bottom CTA Subtitle",
      type: "text",
      rows: 2,
      group: "cta",
      initialValue:
        "Join hundreds of affordable schools and forward-looking CSR leaders in empowering the next generation.",
    }),
    defineField({
      name: "ctaButtonText",
      title: "Bottom CTA Button Text",
      type: "string",
      group: "cta",
      initialValue: "Get in Touch",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Home Page Content",
        subtitle: "Hero, metrics, core propositions, and CTA",
      };
    },
  },
});

