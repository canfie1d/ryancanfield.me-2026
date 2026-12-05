import {defineField, defineType} from 'sanity'
import {slugField} from './portfolioShared'

/** A long-form piece for the Writing page. */
export const essay = defineType({
  name: 'essay',
  title: 'Essay',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    slugField,
    defineField({
      name: 'dek',
      type: 'text',
      rows: 2,
      description: 'One-line summary under the title',
    }),
    defineField({name: 'publishedAt', type: 'date'}),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'Quote', value: 'blockquote'},
          ],
        },
        {
          name: 'codeBlock',
          title: 'Code',
          type: 'object',
          fields: [
            defineField({name: 'language', type: 'string'}),
            defineField({name: 'code', type: 'text', rows: 10}),
          ],
        },
        {
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', type: 'string'})],
        },
      ],
    }),
  ],
})
