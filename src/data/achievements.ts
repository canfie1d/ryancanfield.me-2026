import { AchievementType } from "~/stores/achievements";

export const ACHIEVEMENTS: AchievementType[] = [
  {
    id: "lore_discovered", // ✔️
    title: "Lore Keeper",
    description: "Discover the hidden lore",
    collectedDate: null,
    icon: "scroll",
  },
  {
    id: "the_journey_begins", // ✔️
    title: "The Journey Begins",
    description: "Find the start of the journey",
    collectedDate: null,
    icon: "compass",
  },
  {
    id: "first_timer", // ✔️
    title: "First Timer",
    description: "First time visitor",
    collectedDate: null,
    icon: "one-badge",
  },
  {
    id: "fresh_coat", // ✔️
    title: "Fresh Coat",
    description: "Choose a new theme",
    collectedDate: null,
    icon: "paint-roller",
  },
  {
    id: "custom", // ✔️
    title: "Custom",
    description: "Choose a custom color",
    collectedDate: null,
    icon: "adjustments",
  },
  {
    id: "fully_custom", // ✔️
    title: "Fully Custom",
    description: "Create a fully custom theme",
    collectedDate: null,
    icon: "adjustments-star",
  },
  {
    id: "reward_determination", // ✔️
    title: "Determination is Rewarded",
    description: "Enter the journey code",
    collectedDate: null,
    icon: "ribbon",
  },
  {
    id: "eryndor_mode", // ✔️
    title: "Eryndor Mode",
    description: "Open the chest and unlock Eryndor",
    collectedDate: null,
    icon: "switch",
  },
  {
    id: "lock_down", // ✔️
    title: "Lock Down",
    description: "Lock all four color swatches",
    collectedDate: null,
    icon: "lock2",
  },
  {
    id: "about_face", // ✔️
    title: "Whaddaboutum?",
    description: "Visit the about page",
    collectedDate: null,
    icon: "roundabout",
  },
  {
    id: "all_work_no_play", // ✔️
    title: "All Work and No Play",
    description: "Visit the work page",
    collectedDate: null,
    icon: "axe",
  },
  {
    id: "writers_block", // ✔️
    title: "Writer's Block",
    description: "Visit the writing page",
    collectedDate: null,
    icon: "pen-block",
  },
  {
    id: "reach_out", // ✔️
    title: "Reach Out",
    description: "Visit the contact page",
    collectedDate: null,
    icon: "antenna",
  },
  {
    id: "so_studious", // ✔️
    title: "So Studious",
    description: "Visit a case study page",
    collectedDate: null,
    icon: "book",
  },
  {
    id: "git_good", // ✔️
    title: "Git, Good",
    description: "Visit the GitHub contributions modal",
    collectedDate: null,
    icon: "github",
  },
  {
    id: "octocat_abides", // ✔️
    title: "Octocat Abides",
    description: "Visit Ryan's GitHub profile",
    collectedDate: null,
    icon: "github",
  },
  {
    id: "link_up", // ✔️
    title: "Link Up",
    description: "Visit Ryan's LinkedIn profile",
    collectedDate: null,
    icon: "linkedin",
  },
  {
    id: "extra_medium", // ✔️
    title: "Extra Medium",
    description: "Visit a blog post",
    collectedDate: null,
    icon: "medium",
  },
  {
    id: "copy_pasta", // ✔️
    title: "Copy Pasta",
    description: "Copy a color's hex value",
    collectedDate: null,
    icon: "copy-check",
  },
  {
    id: "lost_and_found", // ✔️
    title: "Lost and Found",
    description: "Visit the 404 page",
    collectedDate: null,
    icon: "404",
  },
  {
    id: "no_code_needed", // ✔️
    title: "No Code Needed",
    description: "Find a shortcut to Eryndor",
    collectedDate: null,
    icon: "path",
  },
  {
    id: "eryndor_visited", // ✔️
    title: "Eryndor Awaits",
    description: "Visit the journey page",
    collectedDate: null,
    icon: "path",
  },
  {
    id: "power_user", // ✔️
    title: "Power User",
    description: "Use a shortcut to navigate the site",
    collectedDate: null,
    icon: "power",
  },
  {
    id: "konami_code", // ✔️
    title: "Too Much Contra",
    description: "↑, ↑, ↓, ↓, ←, →, ←, →, b, a",
    collectedDate: null,
    icon: "controller",
  },
  {
    id: "first_contact", // ✔️
    title: "First Contact",
    description: "Send an email to the developer",
    collectedDate: null,
    icon: "email",
  },
  {
    id: "feeding_back", // ✔️
    title: "Static Feedback",
    description: "Provide feedback on the site",
    collectedDate: null,
    icon: "noise",
  },
  {
    id: "finders_keepers", // ✔️
    title: "Finders Keepers",
    description: "Find the button you hid",
    collectedDate: null,
    icon: "glasses",
  },
  {
    id: "picky_picky", // ✔️
    title: "Captain Curious",
    description: "Inspect an inventory item",
    collectedDate: null,
    icon: "gamepad",
  },
  {
    id: "dark_mode",
    title: "Welcome to the Dark Side",
    description: "Create a dark theme",
    collectedDate: null,
    icon: "deathstar",
  },
  {
    id: "light_mode",
    title: "See the Light",
    description: "Create a light theme",
    collectedDate: null,
    icon: "lightbulb",
  },
  {
    id: "thorough_investigator",
    title: "Thorough Investigator",
    description: "Unlock all themes",
    collectedDate: null,
    icon: "magnifying-glass",
  },
  {
    id: "twenty_five",
    title: "25% Complete",
    description: "One quarter of the way there",
    collectedDate: null,
    icon: "twenty-five",
  },
  {
    id: "fifty_percent",
    title: "50% Complete",
    description: "Halfway there",
    collectedDate: null,
    icon: "fifty",
  },
  {
    id: "seventy_five",
    title: "75% Complete",
    description: "Three quarters of the way there",
    collectedDate: null,
    icon: "seventy-five",
  },
  {
    id: "one_hundred", // ✔️
    title: "100% Complete",
    description:
      "Congratulations! Your reward is the fun you had along the way.",
    collectedDate: null,
    icon: "one-hundred",
  },
  {
    id: "key_fits_nothing",
    title: "Key Fits Nothing",
    description: "Click the locked chest with the key",
    collectedDate: null,
    icon: "icons/tarnished-key-1.png",
  },
  {
    id: "crown",
    title: "Crown",
    description: "Open the chest and claim Eryndor",
    collectedDate: null,
    icon: "crown",
  },
  {
    id: "chalice",
    title: "The Chalice",
    description: "Those who drink from it abandon the path—and never return",
    collectedDate: null,
    icon: "chalice",
  },
  {
    id: "wield",
    title: "Wield",
    description: "Fill all four sockets and earn the Blade of Eryndor",
    collectedDate: null,
    icon: "satchel",
  },
  {
    id: "wanderer",
    title: "Wanderer",
    description: "You started walking.",
    collectedDate: null,
    icon: "compass",
  },
  {
    id: "source_curious",
    title: "Source Curious",
    description: "Follow the trail from the console to GitHub",
    collectedDate: null,
    icon: "github",
  },
  {
    id: "gatherer",
    title: "Gatherer",
    description: "Open your inventory for the first time",
    collectedDate: null,
    icon: "satchel",
  },
  {
    id: "number_cruncher",
    title: "Number Cruncher",
    description: "Find the numbers",
    collectedDate: null,
    icon: "map",
  },
];

export const ACHIEVEMENT_MILESTONES = [
  { id: "twenty_five", threshold: 0.25 },
  { id: "fifty_percent", threshold: 0.5 },
  { id: "seventy_five", threshold: 0.75 },
  { id: "one_hundred", threshold: 1 },
] as const;

const ACHIEVEMENT_MILESTONE_IDS = new Set<string>(
  ACHIEVEMENT_MILESTONES.map(({ id }) => id),
);

export const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map(({ id }) => id));

export function isAchievementId(id: string): boolean {
  return ACHIEVEMENT_IDS.has(id);
}

export function getReachedAchievementMilestones(earnedIds: Iterable<string>): string[] {
  const earned = new Set(earnedIds);
  const progressIds = ACHIEVEMENTS
    .map(({ id }) => id)
    .filter((id) => !ACHIEVEMENT_MILESTONE_IDS.has(id));
  const earnedProgress = progressIds.filter((id) => earned.has(id)).length;
  const progress = progressIds.length === 0 ? 0 : earnedProgress / progressIds.length;

  return ACHIEVEMENT_MILESTONES
    .filter(({ threshold }) => progress >= threshold)
    .map(({ id }) => id);
}
