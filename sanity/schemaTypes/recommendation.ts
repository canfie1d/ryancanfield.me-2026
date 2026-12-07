import { defineType, defineField } from 'sanity'

export const recommendation = defineType({
  name: 'recommendation',
  title: 'Recommendation',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'message',
      type: 'array',
      title: 'Message',
      of: [{ type: 'text' }],
    }),
    defineField({
      name: 'paraphrase',
      type: 'text',
      rows: 4,
      description:
        'Shorter version in the same meaning, shown on the 2026 home page. Shown without quotation marks, because it is not their exact words.',
    }),
    defineField({
      name: 'showOnHome',
      type: 'boolean',
      title: 'Show on the 2026 home page',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      type: 'number',
      title: 'Display Order',
    }),
  ],
  orderings: [
    { title: 'Display Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
})
