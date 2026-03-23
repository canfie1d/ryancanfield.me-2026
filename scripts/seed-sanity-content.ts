/**
 * Seed script for Sanity content migration.
 * Run with: npx tsx scripts/seed-sanity-content.ts
 *
 * Prerequisites:
 * - VITE_SANITY_PROJECT_ID, VITE_SANITY_DATASET, VITE_SANITY_API_VERSION in .env
 * - Sanity CLI: pnpm exec sanity dataset create production (if needed)
 * - Sanity client token with write access
 */

import "dotenv/config";
import { createClient } from "@sanity/client";
import { ACHIEVEMENTS } from "../src/data/achievements";
import { INVENTORY_ITEMS } from "../src/data/inventory";
import { themeConfig, unlockableThemeConfig } from "../src/data/themeConfig";

const projectId = process.env.VITE_SANITY_PROJECT_ID;
const dataset = process.env.VITE_SANITY_DATASET ?? "production";
const apiVersion = process.env.VITE_SANITY_API_VERSION ?? "2024-01-01";
const SANITY_API_TOKEN = process.env.SANITY_API_TOKEN ?? "";

if (!projectId) {
  console.error("Missing VITE_SANITY_PROJECT_ID. Set it in .env");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: SANITY_API_TOKEN,
});

interface PageContentSeed {
  _type: "pageContent";
  pageSlug: string;
  title?: string;
  subtitle?: string;
  icon?: string;
  gameTitle?: string;
  gameSubtitle?: string;
  gameIcon?: string;
  introText?: string;
  introTooltip?: string;
}

const PAGE_CONTENT: PageContentSeed[] = [
  {
    _type: "pageContent",
    pageSlug: "about",
    title: "about",
    subtitle: "",
    icon: "signs",
    gameTitle: "Welcome to Eryndor",
    gameSubtitle: "",
    gameIcon: "icons/old-rolled-scroll.png",
  },
  {
    _type: "pageContent",
    pageSlug: "work",
    title: "work",
    subtitle: "case studies",
    icon: "apps",
    gameTitle: "Hall of Fortune Turning",
    gameSubtitle: "",
    gameIcon: "icons/golden-spade.png",
    introText: `Portfolio sites often showcase the work that was performed without providing additional context for the thinking that led to that outcome. These case studies break down my understanding of the problem that the software should attempt to solve, how I think about turning business objectives into user value, and the result of that work.

While most of my work is either behind a login or under NDA, I do have a few case studies available. I've also included a few open source projects that I created and maintain, or have in the past.`,
  },
  {
    _type: "pageContent",
    pageSlug: "writing",
    title: "writing",
    subtitle: "selected articles",
    icon: "writing",
    gameTitle: "chronicles",
    gameSubtitle: "",
    gameIcon: "icons/black-ravens-feather-quill.png",
    introText:
      "Although I don't have as many opportunities to write as I'd like these days, I do have a few articles that I've written that I'm proud of. Here are a few of my favorites:",
  },
  {
    _type: "pageContent",
    pageSlug: "contact",
    title: "contact",
    subtitle: "get in touch",
    icon: "satellite",
    gameTitle: "send a message home",
    gameSubtitle: "",
    gameIcon: "icons/signet-ring.png",
    introText:
      "I'm not seeking opportunites but I always like hearing from new (and familiar) people!",
  },
  {
    _type: "pageContent",
    pageSlug: "the-scroll",
    title: "Welcome to Eryndor",
    subtitle: "a guide for the curious",
    icon: "map",
    introText:
      "There is a tale told in the lower taverns of Eryndor — not the grand halls where bards perform for coin, but the crooked ones, where the fire burns low and the patrons know better than to ask names.\n\nIt is the tale of the Wayfarer.\n\nNo one agrees on the details. Some say he came from the coast, others from somewhere colder, somewhere without a name on any map. What they agree on is this: he moved. City to city, season to season, always arriving somewhere and always, eventually, leaving. Not running from anything — that much is clear in how the story is told. More like a man who had not yet found the shape of the thing he was looking for.\n\nHe was a maker, they say. A builder of things that worked. He had a gift for the crooked problem, the puzzle no one else wanted to touch — and more than that, he had the patience for it. Where others saw obstruction, he saw the seam. Where others saw ruin, he saw the question worth asking.\n\nBut the road has a cost. Even those who love the wandering come to understand that.\n\nThey say he carries something now. Not a sword, not a map. A name, carved into a small piece of ashwood: Eryndor. The place he is always, slowly, returning to. Not a city. Not exactly. The word means something older — closer to the place that holds you than any location on a road.\n\nHe is still traveling.\n\nSome nights, if the fire burns right and you are paying the right kind of attention, you might notice something in the corner of the room. A mark on the wall. A name above a door.\n\nHe has passed through here.",
    introTooltip:
      "Explore to collect achievements – they unlock automatically as you do things around the site. Visit pages, mess with the theme panel, open the console, find the things that aren't obviously labeled.\n\nYour inventory holds items you discover along the way. Some are found by exploring. Some require a bit more digging.\n\nThemes can be selected in the theme panel. There's at least one that can only be unlocked, not chosen.",
  },
  {
    _type: "pageContent",
    pageSlug: "the-signet",
    introText:
      "Leave a note. It'll be saved with your signet.",
  },
];

async function seedPageContent() {
  for (const doc of PAGE_CONTENT) {
    const existing = await client.fetch(
      `*[_type == "pageContent" && pageSlug == $slug][0]._id`,
      { slug: doc.pageSlug }
    );
    if (existing) {
      await client.createOrReplace({ ...doc, _id: existing });
    } else {
      await client.create(doc);
    }
  }
}

async function seedAchievements() {
  for (let i = 0; i < ACHIEVEMENTS.length; i++) {
    const a = ACHIEVEMENTS[i];
    const doc = {
      _type: "achievement",
      id: a.id,
      title: a.title,
      description: a.description,
      icon: a.icon,
      order: i,
    };
    const existing = await client.fetch(
      `*[_type == "achievement" && id == $id][0]._id`,
      { id: a.id }
    );
    if (existing) {
      await client.createOrReplace({ ...doc, _id: existing });
    } else {
      await client.create(doc);
    }
  }
}

async function seedInventoryItems() {
  const items = [
    { id: "note", ...INVENTORY_ITEMS.note, order: 0 },
    { id: "key", ...INVENTORY_ITEMS.key, order: 1 },
    { id: "code", ...INVENTORY_ITEMS.code, order: 2 },
    {
      id: "wayfarers-compass",
      ...INVENTORY_ITEMS["wayfarers-compass"],
      order: 3,
    },
    { id: "scroll", ...INVENTORY_ITEMS.scroll, order: 4 },
    { id: "shovel", ...INVENTORY_ITEMS.shovel, order: 5 },
    { id: "quill", ...INVENTORY_ITEMS.quill, order: 6 },
    { id: "signet", ...INVENTORY_ITEMS.signet, order: 7 },
    { id: "sword", ...INVENTORY_ITEMS.sword, order: 8 },
    {
      id: "sword-gem",
      ...INVENTORY_ITEMS["sword-gem"],
      addOnFor: "sword" as const,
      order: 9,
    },
  ];
  for (const item of items) {
    const doc = { _type: "inventoryItem", ...item };
    const existing = await client.fetch(
      `*[_type == "inventoryItem" && id == $id][0]._id`,
      { id: item.id }
    );
    if (existing) {
      await client.createOrReplace({ ...doc, _id: existing });
    } else {
      await client.create(doc);
    }
  }
}

async function seedThemes() {
  const themes = [
    ...themeConfig.map((t, i) => ({
      _type: "theme" as const,
      id: t.name,
      displayName: t.name,
      backgroundColors: t.backgroundColors,
      textColors: t.textColors,
      order: i,
      unlockable: false,
    })),
    ...unlockableThemeConfig.map((t, i) => ({
      _type: "theme" as const,
      id: t.name,
      displayName: t.name,
      backgroundColors: t.backgroundColors,
      textColors: t.textColors,
      order: themeConfig.length + i,
      unlockable: true,
    })),
  ];
  for (const theme of themes) {
    const existing = await client.fetch(
      `*[_type == "theme" && id == $id][0]._id`,
      { id: theme.id }
    );
    if (existing) {
      await client.createOrReplace({ ...theme, _id: existing });
    } else {
      await client.create(theme);
    }
  }
}

const UI_STRINGS = {
  _type: "uiStrings" as const,
  formLabelName: "Name",
  formLabelEmail: "Email Address",
  formLabelMessage: "Message",
  formButtonSend: "Send",
  formSuccessMessage:
    "Thanks for reaching out! I'll get back to you as soon as possible.",
  formGameLabelSignatory: "Name",
  formGamePlaceholderSignatory: "Your name",
  formGameLabelMissive: "Message",
  formGamePlaceholderMissive: "Your message",
  formGameButtonSubmit: "Send",
  formGameSuccessMessage: "Got it. Thanks.",
  formCodeButtonClear: "Clear",
  settingsTitle: "Journey",
  settingsSubtitle: "Place items in their sockets to reveal new paths",
  settingsToggleAbout: "The Eye's Path",
  settingsToggleAboutDesc: "Replaces the about content with character GUI",
  settingsToggleWork: "The Seal's Path",
  settingsToggleWorkDesc: "Replaces the work content with achievements GUI",
  settingsToggleWriting: "The Quill's Path",
  settingsToggleWritingDesc:
    "Replaces the writing content with progress/activity log GUI",
  settingsToggleContact: "The Signet's Path",
  settingsToggleContactDesc:
    "Replaces the contact content with feedback/bug report GUI",
  settingsToggleDelete: "Abandon the Journey",
  settingsToggleDeleteDesc:
    "Those who live close to danger know what they risk. Erases all discoveries and progress.",
  settingsButtonCancel: "Stay",
  settingsButtonDelete: "Abandon",
  inventoryTitle: "Satchel",
  inventoryEmptyTitle: "Your pockets are empty. For now.",
  inventoryEmptyMessage:
    "Explore the site and the console. Some items await discovery.",
  inventoryButtonBack: "Return",
  inventoryButtonUse: "Inspect",
  themeModalTitle: "Themes",
  themeLockedTooltip: "There's something hidden here...",
  themeLockMessage:
    "To change your theme unlock one color at minimum.",
  linkGithub: "The Source",
  linkLinkedIn: "LinkedIn Profile",
  linkThemes: "Themes",
  linkInventory: "Satchel",
  linkSettings: "Journey",
  siteName: "ryan canfield",
  notFoundMeta: "④⓪④",
  notFoundTitle: "404",
  notFoundMessage:
    "Oops! The page you're looking for doesn't exist (on this site anyway).",
  notFoundLink: "Go back to the home page",
  githubModalTitle: "Github Contributions per day",
  githubModalSubtitle: "2012 to current",
  githubButtonLabel: "Github Contribution Graph",
  githubPollKeep: "Yeah? Ok- I'll keep it. Thanks for the feedback.",
  githubPollRemove:
    "You're probably right. I'll remove it. Thanks for the feedback.",
  cardTitleThemes: "Themes",
  cardTitleAchievements: "Triumphs",
  cardTitleLore: "Lore",
  loreCountTotal: 4,
  loadingText: "Loading...",
  loadingMessages: [
    "Fetching data...",
    "Almost there...",
    "Hmmmmm...",
    "Ut oh..",
    "..🫠",
  ],
  ariaCloseModal: "Close modal",
  ariaClose: "Close",
  ariaLockedTheme: "Locked theme",
  ariaLockColor: "Lock color",
  ariaHome: "Home",
  ariaCodeDigitTemplate: "Code Digit {n}",
  caseStudyProblem: "Problem Analysis",
  caseStudySolution: "Solution",
  caseStudyResult: "Result",
  workSectionOpenSource: "open source",
  aboutSectionMeta: "lore",
  loginButtonGithub: "Log in with Github",
  colorCopy: "Copy color",
  colorLock: "Lock color",
  colorChooseNew: "Choose new color",
  colorCopiedToast: "Color copied!",
};

async function seedUiStrings() {
  const existing = await client.fetch(`*[_type == "uiStrings"][0]._id`);
  if (existing) {
    await client.createOrReplace({ ...UI_STRINGS, _id: existing });
  } else {
    await client.create(UI_STRINGS);
  }
}

const ERYNDOR_STORY_BLOCKS = [
  {
    _type: "block",
    _key: "story-1",
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: "s1",
        text: "There are a few things hidden in this site. A code, some clues – nothing that was easy to find.",
      },
    ],
  },
  {
    _type: "block",
    _key: "story-2",
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: "s2",
        text: "You tracked them down anyway.",
      },
    ],
  },
  {
    _type: "block",
    _key: "story-3",
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: "s3",
        text: "The theme you just unlocked is called Eryndor. Thanks for going this far.",
      },
    ],
  },
];

const SECRET_ROUTE_BODY_FIRST =
  "You traced the numbers in how you came, or you carried them before you set out—either way, this bend in the road was always yours to find.";

const SECRET_ROUTE_BODY_SECOND =
  "Linger if you wish. No second ward asks for the sequence here; what still calls to you keeps its own mileposts on the long walk. A small compass—cracked but honest—has been set in your satchel for the road ahead.";

async function seedSecretRoute() {
  const doc = {
    _type: "secretRoute",
    bodyFirst: SECRET_ROUTE_BODY_FIRST,
    bodySecond: SECRET_ROUTE_BODY_SECOND,
  };
  const existing = await client.fetch(`*[_type == "secretRoute"][0]._id`);
  if (existing) {
    await client.createOrReplace({ ...doc, _id: existing });
  } else {
    await client.create(doc);
  }
}

async function seedEryndorContent() {
  const doc = {
    _type: "eryndorContent",
    meta: "﹖﹖﹖﹖",
    title: "Eryndor",
    introWithCode:
      "You actually did it. You followed the clues, found the code, and made it all the way here. I genuinely didn't expect everyone to go this far – but here you are.",
    introNoCode:
      "You got here fast. Maybe you knew where you were going, or maybe you were just wandering and got lucky. Either way – welcome.",
    enterCodePrompt:
      "If you've found the code along your travels, enter it here.",
    eryndorIntro: "This is where your journey ends.",
    noCodeHint:
      "I see, however, that you have no code. You definitely know where to look but you're digging too deep.",
    rewardMessage:
      "Your determination has been rewarded.\nA realm awaits — find it in the theme menu when you wish to return.",
    eryndorAvailableMessage:
      "Eryndor awaits in the theme menu.\nI hope you had as much fun finding this as I had hiding it.",
    thanksParticipating: "Thanks for participating.",
    activateButton: "Step through",
    switchButton: "Return to Eryndor",
    story: ERYNDOR_STORY_BLOCKS,
    thanksTraveling: "Thanks for traveling the road to Eryndor.\n– Ryan",
  };
  const existing = await client.fetch(`*[_type == "eryndorContent"][0]._id`);
  if (existing) {
    await client.createOrReplace({ ...doc, _id: existing });
  } else {
    await client.create(doc);
  }
}

const ARTICLE_LINKS = [
  {
    title: "Shopify React Scripts",
    description: "Bespoke Shopify/React Projects in Minutes",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/shopify-react.png",
    url: "https://medium.com/helpful-human/shopify-react-scripts-6e717791d7b4",
    length: "2 min read",
    order: 0,
  },
  {
    title: "Improving Teamwork through Knowledge Sharing",
    description: "Internal meetings for team unity",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/tobythealien.jpg",
    url: "https://medium.com/helpful-human/improving-teamwork-through-knowledge-sharing-e3c6d53e6409",
    length: "3 min read",
    order: 1,
  },
  {
    title: "SVG icon sets in React with Rollup",
    description: 'Follow up to "Embedded SVG icon sets and Reactjs"',
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/svg-rollup.png",
    url: "https://medium.com/helpful-human/svg-icon-sets-in-react-with-rollup-cd10be8206a5",
    length: "2 min read",
    order: 2,
  },
  {
    title: "Improving User Consideration in Development",
    description:
      "While web designers consider end users throughout the design process, developers can get caught up in implementation details and lose focus on why they are writing code in the first place – users.",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/user-consideration.png",
    url: "https://medium.com/helpful-human/improving-user-consideration-in-development-604a4ddeb6dd",
    length: "4 min read",
    order: 3,
  },
  {
    title: "Creating a Custom, Maintainable React-Scripts Package",
    description:
      "When Facebook released Create React App, I was excited to be able to harness their knowledge of the build process in my applications.",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/react-scripts.png",
    url: "https://medium.com/helpful-human/creating-a-custom-maintainable-react-scripts-package-db6d16501a94",
    length: "4 min read",
    order: 4,
  },
  {
    title: "Process & Method",
    description:
      "An adaptation from the speech I gave at Phoenix Design Week's Pecha Kucha talks.",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/icons.png",
    url: "https://medium.com/@Canfie1d/process-method-bddef9f5e47f",
    length: "6 min read",
    order: 5,
  },
  {
    title: "Embedded SVG icon sets and Reactjs",
    description: "How I implemented icons at Synapse Studios",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/sketch.png",
    url: "https://medium.com/@Canfie1d/reactjs-and-embedded-svg-icons-1e6eed0dc16a",
    length: "4 min read",
    order: 6,
  },
  {
    title: "SMACSS/BEM edge case naming convention",
    description:
      "What do you do in cases where BEM methodology fails? What does the fallback naming convention look like?",
    imageUrl: "https://s3-us-west-2.amazonaws.com/ryancanfield.me-images/Link+Images/code.png",
    url: "https://medium.com/@Canfie1d/smacss-bem-edge-case-naming-convention-73be902b1d30",
    length: "3 min read",
    order: 7,
  },
];

const E2E_CASE_STUDY = {
  _type: "caseStudy" as const,
  id: "e2e-case-study",
  title: "E2E Test Case Study",
  subtitle: "For automated testing",
  problem: { content: ["Test problem"], images: [] },
  solution: { content: ["Test solution"], images: [] },
  result: { content: ["Test result"], images: [] },
};

async function seedCaseStudies() {
  const doc = E2E_CASE_STUDY;
  const existing = await client.fetch(
    `*[_type == "caseStudy" && id == $id][0]._id`,
    { id: doc.id }
  );
  if (existing) {
    await client.createOrReplace({ ...doc, _id: existing });
  } else {
    await client.create(doc);
  }
}

async function seedArticleLinks() {
  for (const article of ARTICLE_LINKS) {
    const doc = { _type: "article", ...article };
    const existing = await client.fetch<{ _id: string; image?: unknown } | null>(
      `*[_type == "article" && title == $title][0] { _id, image }`,
      { title: article.title }
    );
    if (existing) {
      // Preserve existing Sanity image when replacing - don't overwrite migrated images
      const docToReplace = existing.image
        ? { ...doc, _id: existing._id, image: existing.image }
        : { ...doc, _id: existing._id };
      await client.createOrReplace(docToReplace);
    } else {
      await client.create(doc);
    }
  }
}

const LORE_PR_URL =
  "https://github.com/canfie1d/ryancanfield.me-2026/pull/1";
const LORE_YES_CORRECT = `Oh good, I was afraid you'd say no. ${LORE_PR_URL}`;

const LORE_META_TEXT =
  "This site has layers—some obvious, some tucked away for the curious. There are a few Easter eggs for those who poke around. Rumors speak of a lush hidden land—if you know where to look.";
const LORE_META_CODE_HINT = "type `cmd + option + j` if you want to know more";

async function seedAboutLoreFix() {
  const about = await client.fetch<{
    _id: string
    loreYes?: string
    metaText?: string | null
    metaCodeHint?: string | null
  }>(
    `*[_type == "about"][0]{ _id, loreYes, metaText, metaCodeHint }`
  );
  if (!about?._id) return;

  const loreYesCurrent = about.loreYes ?? "";
  const needsLoreYesFix =
    loreYesCurrent.includes("nhttps") || !loreYesCurrent.includes(LORE_PR_URL);

  const needsMetaText = !about.metaText;
  const needsMetaCodeHint =
    !about.metaCodeHint || about.metaCodeHint.includes("lore()");

  const patches: Record<string, string> = {};
  if (needsLoreYesFix) patches.loreYes = LORE_YES_CORRECT;
  if (needsMetaText) patches.metaText = LORE_META_TEXT;
  if (needsMetaCodeHint) patches.metaCodeHint = LORE_META_CODE_HINT;

  if (Object.keys(patches).length > 0) {
    await client.patch(about._id).set(patches).commit();
    if (needsLoreYesFix) console.log("Fixed about.loreYes (broken nhttps link)");
    if (needsMetaText || needsMetaCodeHint)
      console.log("Updated about lore section content");
  }
}

async function seedSiteSettings() {
  const doc = {
    _type: "siteSettings",
    siteTitle: "Ryan Canfield – Seattle-based software engineering leader",
    metaDescription:
      "Seattle-based software engineering leader at ASMBL, specializing in impactful solutions with a focus on equity, accessibility, and sustainability. Beyond the code, interests include skateboarding, woodworking, and creative tinkering.",
    ogTitle: "Ryan Canfield",
    ogDescription:
      "Seattle-based software engineering leader at ASMBL, specializing in impactful solutions with a focus on equity, accessibility, and sustainability.",
    ogUrl: "https://ryancanfield.me",
    identityUrl: "https://ryancanfield.netlify.app",
  };
  const existing = await client.fetch(
    `*[_type == "siteSettings"][0]._id`
  );
  if (existing) {
    await client.createOrReplace({ ...doc, _id: existing });
  } else {
    await client.create(doc);
  }
}

async function main() {
  if (!process.env.SANITY_API_TOKEN) {
    console.error("Missing SANITY_API_TOKEN. Set it in .env for write access.");
    process.exit(1);
  }
  await seedPageContent();
  await seedAchievements();
  await seedInventoryItems();
  await seedThemes();
  await seedUiStrings();
  await seedEryndorContent();
  await seedSecretRoute();
  await seedAboutLoreFix();
  await seedSiteSettings();
  await seedCaseStudies();
  await seedArticleLinks();
}

main().catch(console.error);
