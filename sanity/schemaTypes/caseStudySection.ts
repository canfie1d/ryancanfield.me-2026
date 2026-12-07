import { defineArrayMember, defineField, defineType } from 'sanity'

export const caseStudySection = defineType({
  name: 'caseStudySection',
  title: 'Case Study Section',
  type: 'object',
  fields: [
    defineField({
      name: 'content',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'images',
      type: 'array',
      of: [defineArrayMember({ type: 'caseStudyImage' })],
    }),
  ],
})
