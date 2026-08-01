import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docsSidebar: [
    "introduction/what-is-confii",
    {
      type: "category",
      label: "Getting started",
      items: [
        "getting-started/installation",
        "getting-started/quick-start",
        "getting-started/project-status",
      ],
    },
    {
      type: "category",
      label: "Core configuration",
      items: [
        "configuration/sources",
        "configuration/environments",
        "configuration/merge-strategies",
        "configuration/lifecycle",
      ],
    },
    {
      type: "category",
      label: "Values and safety",
      items: [
        "values/type-safe-configuration",
        "validation/validation",
        "secrets/secrets",
      ],
    },
    {
      type: "category",
      label: "Runtime and operations",
      items: [
        "dynamic-configuration/reloading",
        "introspection/explain",
        "drift-and-rollback/drift",
        "drift-and-rollback/snapshots",
        "observability/observability",
      ],
    },
    {
      type: "category",
      label: "Tools and integrations",
      items: [
        "cli/cli",
        "integrations/providers",
        "operations/production-checklist",
        "operations/testing",
      ],
    },
    {
      type: "category",
      label: "Migration and reference",
      items: [
        "migrations/from-viper",
        "migrations/from-koanf",
        "reference/configuration-schema",
        "reference/errors",
        "reference/glossary",
      ],
    },
  ],
};

export default sidebars;
