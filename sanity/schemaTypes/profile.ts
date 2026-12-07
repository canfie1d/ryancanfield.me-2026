import {defineArrayMember, defineField, defineType} from 'sanity'
import {portfolioImage, prose} from './portfolioShared'

const statList = defineField({
  name: 'stats',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'object',
      fields: [
        defineField({name: 'value', type: 'string'}),
        defineField({name: 'label', type: 'string'}),
      ],
      preview: {select: {title: 'value', subtitle: 'label'}},
    }),
  ],
})

/** Home and About copy. One document. */
export const profile = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  groups: [
    {name: 'home', title: 'Home', default: true},
    {name: 'about', title: 'About'},
    {name: 'contact', title: 'Contact'},
  ],
  fields: [
    defineField({
      name: 'headline',
      type: 'string',
      group: 'home',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'lede', type: 'text', rows: 3, group: 'home'}),
    defineField({name: 'location', type: 'string', group: 'home'}),
    {...portfolioImage('heroImage'), group: 'home'},
    {...statList, group: 'home'},
    defineField({
      name: 'aiQuote',
      title: 'How I work with AI: quote',
      type: 'string',
      group: 'home',
    }),
    defineField({
      name: 'aiBody',
      title: 'How I work with AI: body',
      type: 'text',
      rows: 3,
      group: 'home',
    }),
    {...portfolioImage('aiImage'), group: 'home'},
    {...prose('leadership'), group: 'home'},
    defineField({name: 'credentials', type: 'string', group: 'home'}),
    defineField({name: 'closingTitle', type: 'string', group: 'home'}),
    {...prose('about'), group: 'about'},
    defineField({
      name: 'principles',
      type: 'array',
      group: 'about',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'body', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'body'}},
        }),
      ],
    }),
    defineField({name: 'resume', type: 'file', group: 'contact', options: {accept: '.pdf'}}),
    defineField({name: 'linkedin', type: 'url', group: 'contact'}),
    defineField({name: 'github', type: 'url', group: 'contact'}),
  ],
  preview: {prepare: () => ({title: 'Profile'})},
})
