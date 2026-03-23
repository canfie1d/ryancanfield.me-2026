import { defineField, defineType } from 'sanity'

const BODY_FIRST_INITIAL =
  'You traced the numbers in how you came, or you carried them before you set out—either way, this bend in the road was always yours to find.'

const BODY_SECOND_INITIAL =
  'Linger if you wish. No second ward asks for the sequence here; what still calls to you keeps its own mileposts on the long walk. A small compass—cracked but honest—has been set in your satchel for the road ahead.'

export const secretRoute = defineType({
  name: 'secretRoute',
  title: 'Secret route (/6374)',
  type: 'document',
  fields: [
    defineField({
      name: 'bodyFirst',
      type: 'text',
      title: 'First paragraph',
      rows: 4,
      initialValue: BODY_FIRST_INITIAL,
    }),
    defineField({
      name: 'bodySecond',
      type: 'text',
      title: 'Second paragraph',
      rows: 5,
      initialValue: BODY_SECOND_INITIAL,
    }),
  ],
})
