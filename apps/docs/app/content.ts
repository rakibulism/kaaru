export const site = {
  name: "Kaaru",
  pitch: "A design system you can wear in any style.",
  description:
    "Kaaru is a design system, component library, font packs, icon setups and agent skills, published to npm under @kaaru. Components carry the behavior; each project brings its own theme.",
}

export const packages = [
  {
    name: "@kaaru/tokens",
    title: "Tokens",
    subtitle: "Color, type, space, radius and motion as StyleX vars.",
    status: "Base set in place",
  },
  {
    name: "@kaaru/themes",
    title: "Themes",
    subtitle: "Full token sets, one per look.",
    status: "Not started",
  },
  {
    name: "@kaaru/ui",
    title: "Components",
    subtitle: "Behavior first, styled only through tokens.",
    status: "Not started",
  },
  {
    name: "@kaaru/fonts",
    title: "Fonts",
    subtitle: "Open-license fonts with setup that works on first install.",
    status: "Not started",
  },
  {
    name: "@kaaru/icons",
    title: "Icons",
    subtitle: "Setup helpers and agent prompts for icon packs.",
    status: "Not started",
  },
  {
    name: "@kaaru/skills",
    title: "Skills",
    subtitle: "Agent skills you add with one npx command.",
    status: "CLI in place, no skills yet",
  },
] as const
