import { defineArrayMember, defineField } from 'sanity'

/** Plain prose: paragraphs, lists, bold, italic and links. No headings inside sections. */
export const prose = (name: string, title?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{ title: 'Normal', value: 'normal' }],
        lists: [{ title: 'Bullet', value: 'bullet' }],
        marks: {
          decorators: [
            { title: 'Strong', value: 'strong' },
            { title: 'Emphasis', value: 'em' },
            { title: 'Code', value: 'code' },
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [defineField({ name: 'href', type: 'url', title: 'URL' })],
            },
          ],
        },
      }),
    ],
  })

/** An uploaded image with the details the plan requires before anything is published. */
export const portfolioImage = (name: string, title?: string) =>
  defineField({
    name,
    title,
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
      defineField({ name: 'caption', type: 'string' }),
      defineField({ name: 'credit', type: 'string' }),
      defineField({
        name: 'permission',
        title: 'Permission to publish',
        type: 'string',
        options: { list: ['mine', 'redrawn', 'granted', 'pending'] },
        initialValue: 'pending',
        validation: (rule) =>
          rule.custom((value) => (value === 'pending' ? 'Confirm permission before publishing' : true)),
      }),
    ],
  })

export const slugField = defineField({
  name: 'slug',
  type: 'slug',
  options: { source: 'title' },
  validation: (rule) => rule.required(),
})

export const orderField = defineField({ name: 'order', title: 'Display order', type: 'number' })
