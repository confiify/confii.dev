export default {
  config: {
    default: true,
    MD013: false,
    MD024: { siblings_only: true },
    MD025: false,
    MD033: false,
    MD036: false,
    MD041: false,
  },
  globs: [
    "**/*.{md,mdx}",
    "!Ref/**",
    "!node_modules/**",
    "!build/**",
    "!REQUIREMENTS.md",
  ],
};
