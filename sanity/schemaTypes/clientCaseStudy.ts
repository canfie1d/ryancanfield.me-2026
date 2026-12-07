import {defineArrayMember, defineField, defineType} from 'sanity'
import {orderField, portfolioImage, prose, slugField} from './portfolioShared'

/** A full client case study. Clients are never named. */
export const clientCaseStudy = defineType({
  name: 'clientCaseStudy',
  title: 'Client case study',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    slugField,
    defineField({name: 'tag', type: 'string', description: 'Short label, e.g. "Agentic systems"'}),
    defineField({
      name: 'cardSummary',
      type: 'text',
      rows: 3,
      description: 'One or two sentences for the home page card',
    }),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
    orderField,
    prose('summary'),
    defineField({name: 'role', type: 'string'}),
    defineField({name: 'when', type: 'string', description: 'e.g. "2021 to 2024"'}),
    defineField({name: 'team', type: 'string'}),
    defineField({name: 'stack', type: 'text', rows: 3}),
    prose('problem'),
    prose('constraints'),
    prose('howItWorked', 'How it worked'),
    defineField({
      name: 'decisions',
      title: 'Decisions and what they cost',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'decision', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'cost', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'decision', subtitle: 'cost'}},
        }),
      ],
    }),
    prose('result'),
    defineField({
      name: 'stats',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', type: 'string'}),
            defineField({
              name: 'label',
              type: 'string',
              description: 'Always say what the number measures',
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    prose('whatIdChange', "What I'd change"),
    defineField({
      name: 'images',
      type: 'array',
      of: [defineArrayMember(portfolioImage('image'))],
    }),
  ],
  orderings: [{title: 'Display order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'tag'}},
})
