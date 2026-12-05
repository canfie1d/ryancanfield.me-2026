import {defineField, defineType} from 'sanity'
import {orderField, portfolioImage, prose, slugField} from './portfolioShared'

/** A one-screen write-up of a personal project. */
export const personalProject = defineType({
  name: 'personalProject',
  title: 'Personal project',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    slugField,
    defineField({
      name: 'status',
      type: 'string',
      description: 'e.g. "Closed beta". Leave empty if none',
    }),
    defineField({name: 'cardSummary', type: 'text', rows: 3}),
    orderField,
    prose('whatItIs', 'What it is'),
    prose('why', 'Why, or where it came from'),
    prose('decisions'),
    defineField({name: 'stack', type: 'text', rows: 2}),
    defineField({name: 'link', type: 'url'}),
    portfolioImage('image'),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'status', media: 'image'}},
})
