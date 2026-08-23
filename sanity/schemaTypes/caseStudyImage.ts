import { defineField, defineType } from 'sanity'

export const caseStudyImage = defineType({
  name: 'caseStudyImage',
  title: 'Case Study Image',
  type: 'object',
  fields: [
    defineField({
      name: 'src',
      title: 'Image URL',
      type: 'url',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      type: 'string',
    }),
  ],
})
