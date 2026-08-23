import { defineArrayMember, defineField, defineType } from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    defineField({
      name: 'id',
      type: 'string',
      title: 'Slug ID',
      description: 'Used in URL path, e.g. freightweb',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
    }),
    defineField({
      name: 'link',
      type: 'url',
      title: 'External link',
    }),
    defineField({
      name: 'problem',
      title: 'Problem',
      type: 'caseStudySection',
    }),
    defineField({
      name: 'solution',
      title: 'Solution',
      type: 'caseStudySection',
    }),
    defineField({
      name: 'result',
      title: 'Result',
      type: 'caseStudySection',
    }),
    defineField({
      name: 'additionalImages',
      type: 'array',
      of: [defineArrayMember({ type: 'caseStudyImage' })],
    }),
    defineField({
      name: 'videoUrl',
      type: 'url',
    }),
    defineField({
      name: 'videoPoster',
      type: 'url',
    }),
  ],
})
