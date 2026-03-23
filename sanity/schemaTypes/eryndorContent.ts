import { defineType, defineField } from 'sanity'

export const eryndorContent = defineType({
  name: 'eryndorContent',
  title: "Eryndor Content",
  type: 'document',
  fields: [
    defineField({
      name: 'meta',
      type: 'string',
      title: 'Page Meta',
      initialValue: '﹖﹖﹖﹖',
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Page Title',
      initialValue: "Eryndor",
    }),
    defineField({
      name: 'introWithCode',
      type: 'text',
      title: 'Intro (with code param)',
      initialValue:
        "You actually did it! You followed the clues, found the code, and made it all the way here. I genuinely didn't expect anyone to come all this way - but here you are.",
    }),
    defineField({
      name: 'introNoCode',
      type: 'text',
      title: 'Intro (no code param)',
      initialValue:
        "You got here fast. Maybe you knew where you were going, or maybe you were just wandering and got lucky. Either way - welcome.",
    }),
    defineField({
      name: 'enterCodePrompt',
      type: 'text',
      title: 'Enter Code Prompt',
      initialValue:
        "If you've found the code along your travels, enter it here.",
    }),
    defineField({
      name: 'eryndorIntro',
      type: 'text',
      title: "Eryndor Intro",
      initialValue: "This is where your journey to Eryndor ends.",
    }),
    defineField({
      name: 'noCodeHint',
      type: 'text',
      title: 'No Code Hint',
      initialValue:
        "I see, however, that you have no code. You definitely know where to look but you're digging too deep.",
    }),
    defineField({
      name: 'rewardMessage',
      type: 'text',
      title: 'Reward Message',
      initialValue:
        "Your determination has been rewarded.\nA realm awaits — find it in the theme menu when you wish to return.",
    }),
    defineField({
      name: 'eryndorAvailableMessage',
      type: 'text',
      title: 'Eryndor Available Message',
      initialValue:
        "Eryndor awaits in the theme menu.\nI hope you had as much fun finding this as I had hiding it.",
    }),
    defineField({
      name: 'thanksParticipating',
      type: 'string',
      title: 'Thanks Participating',
      initialValue: 'Thanks for participating.',
    }),
    defineField({
      name: 'activateButton',
      type: 'string',
      title: 'Activate Button',
      initialValue: 'Step through',
    }),
    defineField({
      name: 'switchButton',
      type: 'string',
      title: 'Switch Button',
      initialValue: 'Return to Eryndor',
    }),
    defineField({
      name: 'story',
      type: 'array',
      title: 'Story (Eryndor)',
      of: [{ type: 'block' }],
      description: 'The story prose shown after unlocking Eryndor',
    }),
    defineField({
      name: 'thanksTraveling',
      type: 'text',
      title: 'Thanks Traveling',
      initialValue: "Thanks for traveling the road to Eryndor.\n- Ryan",
    }),
  ],
});
