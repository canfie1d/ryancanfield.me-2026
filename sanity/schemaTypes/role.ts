import {defineArrayMember, defineField, defineType} from 'sanity'
import {orderField, prose} from './portfolioShared'

/** One employer on the Experience page. */
export const role = defineType({
  name: 'role',
  title: 'Experience',
  type: 'document',
  fields: [
    defineField({name: 'employer', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'when',
      type: 'string',
      description: 'e.g. "2021 - 2026". Never "Present" for past roles',
    }),
    defineField({
      name: 'titles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'when', type: 'string'}),
          ],
          preview: {select: {title: 'title', subtitle: 'when'}},
        }),
      ],
    }),
    prose('body'),
    orderField,
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'employer', subtitle: 'when'}},
})
