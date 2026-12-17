import { defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Us Page",
  type: "document",
  groups: [
    { name: "nav", title: "1. Page Header & Nav" },
    { name: "visionMission", title: "2. Vision & Mission" },
    { name: "problemSolution", title: "3. The Problem & Solution" },
    { name: "priorities", title: "4. Our Priorities" },
    { name: "story", title: "5. Our Story" },
  ],
  fields: [
    // Header
    defineField({
      name: "pageHeading",
      title: "Page Main Heading",
      type: "string",
      group: "nav",
      initialValue: "About Ignis Careers",
    }),
    defineField({
      name: "pageTagline",
      title: "Page Tagline",
      type: "string",
      group: "nav",
      initialValue: "Empowering children and educators across India through purposeful learning.",
    }),

    // Vision & Mission
    defineField({
      name: "visionHeading",
      title: "Vision Title",
      type: "string",
      group: "visionMission",
      initialValue: "Our Vision",
    }),
    defineField({
      name: "visionText",
      title: "Vision Statement",
      type: "text",
      rows: 3,
      group: "visionMission",
      initialValue:
        "To reduce social inequality through quality and purposeful education by transforming the teaching and learning processes.",
    }),
    defineField({
      name: "missionHeading",
      title: "Mission Title",
      type: "string",
      group: "visionMission",
      initialValue: "Our Mission",
    }),
    defineField({
      name: "missionPoint1",
      title: "Mission Point 1",
      type: "text",
      rows: 2,
      group: "visionMission",
      initialValue:
        "Break away from rote learning and passive teaching practices and set a culture of active and collaborative learning.",
    }),
    defineField({
      name: "missionPoint2",
      title: "Mission Point 2",
      type: "text",
      rows: 2,
      group: "visionMission",
      initialValue:
        "We reach and empower school leaders, teachers and children in socially disadvantaged communities to understand their need and communicate the benefits for improving the quality of education.",
    }),
    defineField({
      name: "missionPoint3",
      title: "Mission Point 3",
      type: "text",
      rows: 2,
      group: "visionMission",
      initialValue:
        "We design innovative, affordable and culturally relevant English and Life Skills programmes for the disadvantaged communities delivered through experiential and joyful learning approach.",
    }),

    // The Problem & The Solution
    defineField({
      name: "problemTitle",
      title: "The Problem Title",
      type: "string",
      group: "problemSolution",
      initialValue: "The Problem",
    }),
    defineField({
      name: "problemText1",
      title: "The Problem Paragraph 1",
      type: "text",
      rows: 3,
      group: "problemSolution",
      initialValue:
        "The current education system only prepares students for examinations but deprives them of essential life skills. They are taught by rote and are very rarely given the opportunity to overcome real-life challenges using what they have learnt.",
    }),
    defineField({
      name: "problemText2",
      title: "The Problem Paragraph 2",
      type: "text",
      rows: 3,
      group: "problemSolution",
      initialValue:
        "The lack of life skills deprives them of the ability to make informed decisions and also drastically decreases their ability to understand and process information, thus contributing to their unemployability.",
    }),
    defineField({
      name: "solutionTitle",
      title: "The Solution Title",
      type: "string",
      group: "problemSolution",
      initialValue: "The Solution",
    }),
    defineField({
      name: "solutionText1",
      title: "The Solution Paragraph 1",
      type: "text",
      rows: 3,
      group: "problemSolution",
      initialValue:
        "After four years of intensive research in the villages of India, we’ve come up with an English and Life Skills curriculum. We nurture a culture of learning by promoting joyful learning. The English and Life Skills curriculum enables them to read, write, listen and communicate with ease.",
    }),
    defineField({
      name: "solutionText2",
      title: "The Solution Paragraph 2",
      type: "text",
      rows: 2,
      group: "problemSolution",
      initialValue:
        "Now, five years after Ignis’ intervention, 90 percent of the children going to schools in the villages are enrolled in higher education in colleges.",
    }),

    // Our Priorities Section
    defineField({
      name: "prioritiesHeading",
      title: "Our Priorities Heading",
      type: "string",
      group: "priorities",
      initialValue: "OUR PRIORITIES",
    }),
    defineField({
      name: "prioritiesSubheading",
      title: "Our Priorities Subheading",
      type: "text",
      rows: 2,
      group: "priorities",
      initialValue:
        "Four interconnected strategic pillars designed to shift classroom culture from passive rote memorization to lifelong student agency.",
    }),

    // Our Story Section
    defineField({
      name: "storyHeading",
      title: "Our Story Heading",
      type: "string",
      group: "story",
      initialValue: "OUR STORY",
    }),
    defineField({
      name: "storySubtitle",
      title: "Our Story Subtitle",
      type: "string",
      group: "story",
      initialValue: "From rural Telangana classrooms to nationwide educational movement.",
    }),
    defineField({
      name: "storyParagraph1",
      title: "Story Paragraph 1",
      type: "text",
      rows: 4,
      group: "story",
      initialValue:
        "Ignis Careers was founded with a single, urgent realization: millions of children in affordable private schools and government schools spend a decade in school without acquiring the confidence to converse, think critically, or make informed life decisions.",
    }),
    defineField({
      name: "storyParagraph2",
      title: "Story Paragraph 2",
      type: "text",
      rows: 4,
      group: "story",
      initialValue:
        "Beginning with grassroots research in rural schools across southern India, our team worked directly alongside educators and community leaders to build participatory pedagogy that turns every child into an active learner.",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "About Us Page Content",
        subtitle: "Vision, Mission, Problem/Solution, Priorities, Story",
      };
    },
  },
});

