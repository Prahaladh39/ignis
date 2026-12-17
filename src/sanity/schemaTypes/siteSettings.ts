import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings & Footer",
  type: "document",
  groups: [
    { name: "general", title: "1. General Brand & SEO" },
    { name: "contact", title: "2. Contact Information" },
    { name: "social", title: "3. Social Media Links" },
    { name: "footer", title: "4. Footer Text" },
  ],
  fields: [
    // General
    defineField({
      name: "siteName",
      title: "Organization Name",
      type: "string",
      group: "general",
      initialValue: "Ignis Careers",
    }),
    defineField({
      name: "tagline",
      title: "Site Tagline",
      type: "string",
      group: "general",
      initialValue: "Learning that gives young people the confidence to act",
    }),

    // Contact
    defineField({
      name: "contactEmail",
      title: "Official Email Address",
      type: "string",
      group: "contact",
      initialValue: "contact@igniscareers.com",
    }),
    defineField({
      name: "contactPhone",
      title: "Phone Number",
      type: "string",
      group: "contact",
      initialValue: "+91 9988776655",
    }),
    defineField({
      name: "officeAddress",
      title: "Registered Office Address",
      type: "text",
      rows: 3,
      group: "contact",
      initialValue:
        "Ignis Careers Pvt. Ltd., Plot No. 42, Jubilee Hills, Hyderabad, Telangana 500033",
    }),

    // Social Links
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn Page URL",
      type: "url",
      group: "social",
      initialValue: "https://www.linkedin.com/company/ignis-careers/",
    }),
    defineField({
      name: "twitterUrl",
      title: "Twitter / X Profile URL",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "youtubeUrl",
      title: "YouTube Channel URL",
      type: "url",
      group: "social",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook Page URL",
      type: "url",
      group: "social",
    }),

    // Footer
    defineField({
      name: "footerCopyright",
      title: "Footer Copyright Notice",
      type: "string",
      group: "footer",
      initialValue: "© 2026 Ignis Careers. All rights reserved.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings & Global Footer",
        subtitle: "Brand info, contact details, and social links",
      };
    },
  },
});

