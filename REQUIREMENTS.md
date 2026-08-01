# Confii.dev Website — Product and Technical Requirements

## 1. Project Overview

### 1.1 Project name

**Confii.dev — Official Website, Documentation and Developer Portal**

### 1.2 Product

**Confii**, including the Go implementation currently known as **Confii-go**.

### 1.3 Primary domain

`https://confii.dev`

### 1.4 Purpose

Design and develop a beautiful, modern, highly trustworthy website that establishes Confii as a serious configuration management platform for Go applications.

The website must serve four primary purposes:

1. Explain what Confii is and why it exists.
2. Help developers install and successfully use Confii.
3. demonstrate Confii’s reliability, security and technical depth.
4. Build an open-source community around the project.

The site must not feel like a generic Docusaurus template. Docusaurus will provide the underlying content and documentation platform, but the public website must have a distinctive product identity and a polished, premium design.

---

# 2. Product Positioning

Confii must be presented as:

> **Complete configuration management for Go.**

The website must distinguish configuration management from basic configuration loading.

Confii’s product story should focus on the complete configuration lifecycle:

* Load configuration from multiple sources.
* Merge configuration predictably.
* Resolve environment-specific values.
* Validate configuration.
* Resolve secrets securely.
* Track the source of every value.
* Explain how a value was produced.
* Detect configuration drift.
* Reload configuration safely.
* Observe configuration access and changes.
* Create snapshots and restore previous versions.
* Support secure, verifiable software releases.

The site must avoid unsupported superlatives such as “the best,” “the fastest” or “the most secure” unless the claim is supported by reproducible evidence.

All technical claims must link to one or more of:

* Documentation
* Source code
* Automated tests
* Benchmarks
* CI workflows
* Security controls
* Release artifacts
* Independent standards or verifications

---

# 3. Target Audiences

## 3.1 Primary audience

* Go developers
* Backend engineers
* Platform engineers
* DevOps engineers
* Site reliability engineers
* Cloud infrastructure engineers
* Software architects
* Open-source maintainers

## 3.2 Secondary audience

* Engineering managers
* Security engineers
* Technical evaluators
* Enterprise architecture teams
* Contributors
* Technical writers
* Students learning production Go development

## 3.3 Main user journeys

### First-time visitor

1. Understand Confii within 10 seconds.
2. See why it differs from configuration loaders.
3. View a short working example.
4. Open the quick-start documentation.
5. Install Confii or visit GitHub.

### Developer evaluating Confii

1. Review supported capabilities.
2. Compare Confii with alternatives.
3. Check compatibility and limitations.
4. Review security and maintenance practices.
5. Run a working example.
6. Decide whether Confii is suitable for production use.

### Existing Confii user

1. Search documentation.
2. Find configuration examples.
3. Check version-specific documentation.
4. View release notes and migration guides.
5. Troubleshoot an error.
6. Report an issue or ask the community.

### Potential contributor

1. Understand the architecture.
2. Read contribution guidelines.
3. Find issues suitable for contribution.
4. Preview documentation changes.
5. Join project discussions.

---

# 4. Domain and URL Strategy

## 4.1 Canonical content structure

All primary content must use the root domain and path-based URLs:

```text
https://confii.dev/
https://confii.dev/docs/
https://confii.dev/blog/
https://confii.dev/features/
https://confii.dev/integrations/
https://confii.dev/examples/
https://confii.dev/compare/
https://confii.dev/security/
https://confii.dev/trust/
https://confii.dev/releases/
https://confii.dev/roadmap/
https://confii.dev/community/
```

Using one canonical domain will consolidate SEO authority, simplify analytics and provide a consistent user experience.

## 4.2 Required domain redirects

Configure permanent redirects:

```text
https://www.confii.dev/*  → https://confii.dev/*
https://docs.confii.dev/* → https://confii.dev/docs/*
https://blog.confii.dev/* → https://confii.dev/blog/*
```

The redirects must preserve:

* Path
* Query string
* HTTPS
* Appropriate `301` status

The subdomains must not serve duplicate copies of the same content.

## 4.3 Reserved future domains

Reserve the following names without requiring them for the initial launch:

```text
play.confii.dev
api.confii.dev
status.confii.dev
community.confii.dev
packages.confii.dev
```

Recommended future use:

* `play.confii.dev` — interactive configuration playground
* `api.confii.dev` — hosted services or API
* `status.confii.dev` — operational status for hosted Confii services
* `community.confii.dev` — community discussion shortcut
* `packages.confii.dev` — package and distribution information

Until these products exist, the domains should remain unused or redirect to an explanatory page. They must not imply the availability of services that do not yet exist.

---

# 5. Required Website Sections

## 5.1 Home page

Route:

```text
/
```

The home page must communicate Confii’s purpose immediately.

### Required hero content

* Confii logo
* Clear headline
* One-sentence value proposition
* Primary call to action: **Get Started**
* Secondary call to action: **View on GitHub**
* Installation command with copy button
* Short terminal or code demonstration
* Current stable version
* Supported Go version or compatibility link

Suggested headline:

> Configuration management for production Go applications.

Suggested supporting statement:

> Load, merge, validate, explain, secure and monitor configuration throughout its complete lifecycle.

### Required home-page sections

1. Hero
2. Social and technical proof
3. Problem statement
4. Core capability overview
5. Interactive or animated configuration flow
6. “Why not just use a loader?” explanation
7. Quick-start code example
8. Major integrations
9. Security and release assurance
10. Confii versus basic loaders
11. Documentation and examples
12. Recent releases
13. Recent blog posts
14. Community contribution call to action
15. Final installation call to action

### Trust indicators

Display only verifiable indicators, such as:

* Latest release
* CI status
* Test coverage
* OpenSSF status
* Security Scorecard
* Licence
* Supported Go versions
* Release provenance
* SBOM availability

Badges must not dominate the design. Present them in a structured “Verified project controls” section rather than displaying an unorganized badge wall.

---

## 5.2 Documentation

Route:

```text
/docs/
```

### Required documentation categories

#### Introduction

* What is Confii?
* Why Confii?
* Concepts and terminology
* Supported platforms
* Compatibility policy
* Project status
* Known limitations

#### Getting started

* Installation
* Five-minute quick start
* Create a Confii project
* Load the first configuration
* Type-safe configuration
* CLI quick start
* Starter repository

#### Core configuration

* Creating a configuration instance
* Configuration files
* Environment variables
* Environment selection
* Includes and defaults
* Multiple configuration sources
* Merge strategies
* Per-path merge strategies
* Override precedence
* Configuration lifecycle

#### Values and type safety

* Reading values
* Typed getters
* Generic typed configuration
* Struct mapping
* Defaults
* Missing and invalid values
* Conversion rules

#### Validation

* Struct-tag validation
* JSON Schema validation
* Validation lifecycle
* Error handling
* Custom validators
* Validation examples

#### Secrets

* Secret placeholders
* Environment-based secrets
* HashiCorp Vault
* OpenBao
* AWS Secrets Manager
* Azure Key Vault
* Google Cloud Secret Manager
* Caching and expiration
* Authentication options
* Security boundaries
* Production recommendations

#### Dynamic configuration

* File watching
* Reload lifecycle
* Incremental reload
* Concurrency behaviour
* Change notifications
* Failure handling
* Safe production patterns

#### Introspection and debugging

* Explain a configuration value
* Source tracking
* Configuration layers
* Override history
* Debug reports
* Troubleshooting precedence
* Redaction of secrets

#### Drift, snapshots and rollback

* Comparing configurations
* Drift baselines
* Drift detection
* Creating snapshots
* Comparing snapshots
* Restoring previous versions
* Operational recommendations

#### Observability

* Events
* Metrics
* Logging
* OpenTelemetry integration
* Monitoring changes
* Sensitive data handling

#### CLI

* Installation
* Commands
* Global flags
* Project initialization
* Validation
* Explanation and diagnostics
* Export
* Shell completion
* Exit codes
* Automation examples

#### Cloud and provider integrations

* AWS
* Azure
* Google Cloud
* Vault and OpenBao
* IBM Cloud
* Git sources
* HTTP sources
* Build tags and optional modules

#### Operations

* Production checklist
* Security checklist
* Deployment patterns
* Containers
* Kubernetes
* CI/CD
* Testing configuration
* Disaster recovery
* Performance considerations

#### Migration guides

* Migrating from Viper
* Migrating from Koanf
* Migrating from environment-only configuration
* Migrating from custom configuration code
* Migrating between Confii major versions

#### Reference

* Configuration schema
* API links
* CLI reference
* Error catalogue
* Environment variables
* Supported file formats
* Feature support matrix
* Glossary

### Documentation features

The documentation must provide:

* Left sidebar navigation
* Right-side table of contents
* Full-text search
* Previous and next page navigation
* Copyable code blocks
* Line highlighting
* Tabs for alternatives
* Version selector
* “Edit this page” link
* “Report documentation issue” link
* Last updated information
* Reading time where useful
* Clear warning, note, tip and danger callouts
* Automatic heading anchors
* Responsive mobile navigation
* Print-friendly pages

### Documentation versioning

Initially maintain:

```text
/docs/       Current stable documentation
/docs/next/  Unreleased documentation, only when needed
```

Do not create a permanent documentation copy for every patch release.

Create new frozen documentation only when a major or materially incompatible version requires continued support.

Old versions must visibly display one of:

* Unmaintained
* Unsupported
* Archived

---

## 5.3 Blog

Route:

```text
/blog/
```

### Blog objectives

* Educate developers
* Explain configuration-management problems
* Demonstrate Confii capabilities
* Publish engineering decisions
* Announce releases
* Build search-engine visibility
* Attract contributors
* Establish technical credibility

### Required blog categories

* Engineering
* Tutorials
* Releases
* Security
* Architecture
* Configuration management
* Go
* DevOps
* Comparisons
* Community

### Required blog functionality

* Author profiles
* Tags
* Category filtering
* Archive page
* RSS feed
* Atom or JSON feed where practical
* Social sharing metadata
* Canonical URL support
* Reading time
* Related articles
* Previous and next articles
* Table of contents
* Syntax highlighting
* Share buttons that do not require invasive tracking
* Draft and scheduled-content workflow
* Featured article support

### Initial flagship articles

1. Why Go Needs Configuration Management, Not Another Loader
2. Confii vs Viper vs Koanf
3. Tracking the Origin of Every Configuration Value
4. Configuration Drift Detection in Go
5. Type-Safe Configuration with Go Generics
6. Safely Reloading Configuration in Running Services
7. Secret Resolution Across Cloud Providers
8. Designing Verifiable Open-Source Releases
9. Migrating from Viper to Confii
10. How Confii Handles Multi-Source Configuration Precedence

---

## 5.4 Features

Route:

```text
/features/
```

Create a high-level feature overview with links to detailed capability pages.

Required capability pages:

```text
/features/multi-source-loading/
features/merge-strategies/
features/type-safety/
features/validation/
features/secrets/
features/introspection/
features/drift-detection/
features/dynamic-reload/
features/versioning-and-rollback/
features/observability/
features/cli/
features/release-security/
```

Each capability page must include:

* Problem being solved
* Confii’s approach
* Short code example
* Architecture or flow diagram
* Important limitations
* Links to documentation
* Links to relevant source code
* Links to tests or verification where useful

---

## 5.5 Integrations

Route:

```text
/integrations/
```

Required integration groups:

* File formats
* Environment variables
* Cloud configuration sources
* Secret stores
* Git
* HTTP
* Observability
* CI/CD
* Containers and Kubernetes

Each integration card must indicate:

* Supported status
* Required module
* Required build tag
* Authentication methods
* Documentation link
* Verification level
* Known limitations

Use clear status labels:

* Stable
* Beta
* Experimental
* Planned
* Community maintained
* Deprecated

Do not label an integration “supported” when it is only planned.

---

## 5.6 Comparison centre

Routes:

```text
/compare/
/compare/viper/
/compare/koanf/
/compare/confita/
/compare/custom-configuration/
```

### Comparison principles

Every comparison must be:

* Respectful
* Factual
* Reproducible
* Dated
* Version-specific
* Linked to sources
* Clear about Confii’s own limitations

Comparison tables must include:

* Last verified date
* Compared version
* Test or research method
* Links to supporting documentation
* Correction mechanism

Include a visible invitation for maintainers of compared projects to submit corrections.

Do not manipulate category definitions solely to make Confii appear superior.

---

## 5.7 Examples and recipes

Route:

```text
/examples/
```

Required examples:

* Minimal Go application
* Typed configuration
* YAML plus environment overrides
* Development and production environments
* Per-path merge strategies
* Secret resolution
* Vault or OpenBao
* AWS
* Azure
* Google Cloud
* File watching
* Drift detection
* Snapshot and rollback
* Observability
* Testing configuration
* CLI automation
* Docker
* Kubernetes
* Twelve-factor application
* Microservice configuration

Each example must include:

* Goal
* Prerequisites
* Complete code
* Configuration files
* Commands to run
* Expected output
* Failure cases
* Link to a runnable GitHub example

---

## 5.8 Security

Route:

```text
/security/
```

Required content:

* Security policy
* Supported versions
* Vulnerability reporting process
* Private disclosure instructions
* Expected response process
* Secret-handling boundaries
* Threat-model summary
* Dependency security
* Static analysis
* Vulnerability scanning
* Fuzz testing
* Release integrity
* SBOMs
* Provenance
* Signing and verification
* Known security limitations
* Link to `SECURITY.md`

Do not display private security contact details that create spam or abuse risk. Use the official security-advisory process where possible.

---

## 5.9 Trust centre

Route:

```text
/trust/
```

The Trust Centre must consolidate evidence rather than marketing claims.

Required sections:

* Project maintenance status
* Release process
* Compatibility policy
* Security controls
* Supply-chain assurance
* Test strategy
* Coverage policy
* Provider verification matrix
* Dependency policy
* Deprecation policy
* Governance
* Licence
* Responsible disclosure
* Known limitations
* Benchmark methodology
* Links to machine-readable security metadata
* Links to release SBOMs and provenance

Where possible, trust evidence should be automatically linked to the relevant release rather than manually copied into the site.

---

## 5.10 Releases and changelog

Route:

```text
/releases/
```

Required functionality:

* Latest stable release
* Prerelease indicator
* Release date
* Release notes
* Upgrade instructions
* Breaking changes
* Security fixes
* Deprecations
* Contributors
* Links to GitHub release
* Checksums
* SBOM
* Provenance
* Signature verification instructions

The website should retrieve release metadata during the build or maintain a generated local cache. A temporary GitHub API failure must not break the production build.

---

## 5.11 Roadmap

Route:

```text
/roadmap/
```

Required roadmap categories:

* Planned
* In progress
* Released
* Under consideration
* Not planned

Roadmap items must link to corresponding GitHub issues or discussions.

The roadmap must include a disclaimer that plans may change.

---

## 5.12 Community

Route:

```text
/community/
```

Required links and information:

* GitHub repository
* GitHub Discussions
* Issue tracker
* Contribution guide
* Code of conduct
* Good first issues
* Security reporting
* Documentation contributions
* Feature requests
* Support expectations
* Maintainer information
* Community recognition

---

## 5.13 Support

Route:

```text
/support/
```

Clearly distinguish:

* Documentation questions
* Bug reports
* Feature requests
* Security vulnerabilities
* General discussion
* Commercial or enterprise enquiries, only when available

Do not imply guaranteed support response times unless a formal support commitment exists.

---

## 5.14 Legal and policy pages

Required routes:

```text
/legal/privacy/
/legal/terms/
/legal/trademarks/
/legal/cookies/
```

The initial site should avoid nonessential cookies.

Where analytics is cookie-free, explain this clearly in the privacy notice.

---

# 6. Visual and Brand Requirements

## 6.1 Design direction

The visual identity must communicate:

* Precision
* Reliability
* Transparency
* Security
* Technical depth
* Modern engineering
* Developer friendliness

The design must feel closer to a premium developer product than a standard documentation template.

Reference qualities:

* Spacious layout
* Clear typography
* Strong hierarchy
* Clean diagrams
* Refined motion
* High-quality code examples
* Restrained use of gradients
* Consistent iconography
* Excellent dark mode

Avoid:

* Excessive animations
* Generic stock photography
* Overloaded dashboards
* Large walls of badges
* Neon colours on every element
* Unsupported enterprise-style claims
* Artificial testimonials
* Visual clutter

## 6.2 Theme

Support:

* Light mode
* Dark mode
* System-preference detection
* Persistent user selection

Both themes must receive equal design attention.

## 6.3 Suggested colour direction

Use the existing Confii logo as the starting point.

Recommended design system:

* Deep navy or charcoal foundation
* Blue or teal primary accent
* Restrained violet secondary accent
* Green only for verified success states
* Amber for warnings
* Red for errors or dangerous actions
* Neutral greys for documentation surfaces

All combinations must meet WCAG contrast requirements.

## 6.4 Typography

Use a high-quality open-source sans-serif font for interface text and a readable monospace font for code.

Requirements:

* Self-host fonts when licence permits.
* Minimize font files and weights.
* Use fallback system fonts.
* Avoid layout shifts caused by font loading.
* Do not commit font files without verifying redistribution rights.

## 6.5 Responsive design

The complete site must work at:

* 320 px mobile width
* Standard mobile devices
* Tablets
* Laptops
* Desktop monitors
* Large high-resolution displays

Documentation tables and code blocks must remain usable on small screens.

## 6.6 Motion

Motion may be used for:

* Hero configuration flow
* Section transitions
* Copy confirmation
* Tab changes
* Diagram emphasis

Requirements:

* Keep animations brief and purposeful.
* Respect `prefers-reduced-motion`.
* Never make reading dependent on animation.
* Avoid autoplaying video with sound.

---

# 7. Reusable UI Components

Develop reusable components for:

* Hero
* Feature cards
* Integration cards
* Trust indicators
* Code example tabs
* Installation command
* Terminal window
* Configuration-flow diagram
* Source-precedence visualizer
* Comparison table
* Release card
* Security-control matrix
* Compatibility matrix
* Status badge
* Callout
* Testimonial or adoption quote
* Blog card
* Contributor card
* GitHub call to action
* Newsletter form, when introduced
* Copy button
* External-link indicator
* Version warning banner
* Deprecation banner
* Feedback widget
* Related-content cards

Components must support keyboard navigation and both colour modes.

---

# 8. Interactive Demonstrations

## 8.1 Initial interactive demo

The first release should include a client-side demonstration showing:

1. Default YAML configuration
2. Environment-specific override
3. Environment variable override
4. Final merged configuration
5. Source of each resulting value

The demonstration must be clearly identified as an educational simulation unless it executes the actual Confii engine.

## 8.2 Future playground

A later phase may provide a real playground at:

```text
play.confii.dev
```

Potential functions:

* Paste YAML, JSON or TOML
* Add environment overrides
* Select merge strategy
* View final output
* Explain value origins
* Display validation errors
* Generate starter configuration

The playground must never transmit pasted configuration to a server without explicit disclosure and consent.

---

# 9. Search

## 9.1 Search requirements

Search must cover:

* Documentation
* Blog
* Feature pages
* Integrations
* Examples
* Release notes
* Error catalogue

Search results must show:

* Title
* Content type
* Section
* Matching excerpt
* Documentation version where applicable

## 9.2 Search implementation

Preferred production option:

* Algolia DocSearch

Fallback:

* Local static search

The site must not fail when the external search service is unavailable.

---

# 10. SEO and Discoverability

## 10.1 Required SEO implementation

Every public page must include:

* Unique title
* Meta description
* Canonical URL
* Open Graph metadata
* X/Twitter card metadata
* Social preview image
* Semantic headings
* Structured internal links
* Sitemap inclusion
* Appropriate robots directives

## 10.2 Structured data

Implement applicable JSON-LD types:

* `Organization`
* `SoftwareApplication`
* `SoftwareSourceCode`
* `TechArticle`
* `BlogPosting`
* `BreadcrumbList`
* `FAQPage`, only where content qualifies

## 10.3 Technical SEO

Required:

* XML sitemap
* `robots.txt`
* Canonical domain enforcement
* No indexing of preview deployments
* No duplicate content across subdomains
* Meaningful 404 page
* Redirect map for renamed documentation
* Stable human-readable URLs
* RSS discovery metadata
* Correct language metadata
* `hreflang` when localization is introduced

## 10.4 Developer and AI discovery

Publish:

```text
/llms.txt
/llms-full.txt
```

The files should point automated tools toward:

* Documentation
* API reference
* Examples
* Security policy
* Licence
* Source repository
* Current stable version

These files must not contain secrets, private content or unsupported claims.

---

# 11. Accessibility

The website must target **WCAG 2.2 AA**.

Required:

* Full keyboard operation
* Visible focus states
* Skip-to-content link
* Semantic landmarks
* Correct heading hierarchy
* Accessible form labels
* Alternative text for meaningful images
* Decorative images hidden from assistive technology
* Sufficient colour contrast
* Accessible tables
* Accessible tabs and accordions
* Screen-reader announcements for copy actions
* Reduced-motion support
* No keyboard traps
* Descriptive link text
* Accessible code-block controls

Automated accessibility testing must be supplemented by manual keyboard and screen-reader checks for primary routes.

---

# 12. Performance Requirements

Target production metrics:

* Lighthouse Performance: at least 90 on mobile
* Lighthouse Accessibility: at least 95
* Lighthouse Best Practices: at least 95
* Lighthouse SEO: at least 95
* Largest Contentful Paint: below 2.5 seconds at the 75th percentile
* Cumulative Layout Shift: below 0.1
* Interaction to Next Paint: below 200 ms at the 75th percentile

Additional requirements:

* Optimize all images.
* Prefer SVG for diagrams and icons.
* Lazy-load below-the-fold media.
* Avoid unnecessary client-side JavaScript.
* Split heavy interactive components.
* Preload only critical resources.
* Minimize third-party scripts.
* Cache immutable assets.
* Prevent font-related layout shift.
* Keep the initial home-page experience functional without client-side hydration.

---

# 13. Technical Architecture

## 13.1 Core stack

* Latest stable Docusaurus 3.x release
* TypeScript
* React
* MDX
* Docusaurus classic preset
* Customized theme components
* CSS Modules and global design tokens
* Cloudflare Pages
* GitHub source repository
* Node.js active LTS
* `pnpm` package manager
* Lockfile committed to source control

Pin major dependencies and avoid floating production versions.

## 13.2 Repository

Recommended repository:

```text
confiify/confii.dev
```

## 13.3 Suggested project structure

```text
confii.dev/
├── blog/
│   ├── authors.yml
│   ├── tags.yml
│   └── YYYY-MM-DD-post-name/
├── docs/
│   ├── introduction/
│   ├── getting-started/
│   ├── configuration/
│   ├── validation/
│   ├── secrets/
│   ├── dynamic-configuration/
│   ├── introspection/
│   ├── drift-and-rollback/
│   ├── observability/
│   ├── cli/
│   ├── integrations/
│   ├── operations/
│   ├── migrations/
│   └── reference/
├── src/
│   ├── components/
│   ├── css/
│   ├── data/
│   ├── pages/
│   ├── theme/
│   ├── hooks/
│   └── utils/
├── static/
│   ├── branding/
│   ├── diagrams/
│   ├── examples/
│   ├── icons/
│   ├── social/
│   ├── _headers
│   ├── _redirects
│   ├── robots.txt
│   ├── llms.txt
│   └── llms-full.txt
├── scripts/
│   ├── fetch-releases.ts
│   ├── generate-trust-data.ts
│   ├── validate-links.ts
│   └── generate-social-images.ts
├── tests/
│   ├── unit/
│   ├── accessibility/
│   ├── e2e/
│   └── visual/
├── docusaurus.config.ts
├── sidebars.ts
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
└── README.md
```

## 13.4 Content ownership

Keep content responsibilities clear.

### Confii-go repository

* Source-level package documentation
* GoDoc comments
* Code examples tied directly to packages
* Contributor and development instructions
* Source-controlled security metadata
* Release workflows

### Confii.dev repository

* Product website
* User documentation
* Tutorials
* Concepts
* Integrations
* Comparisons
* Blog
* Trust centre
* Release presentation
* Migration guides

Do not maintain two manually edited copies of the same content.

Where source-level documentation must appear on the website, generate or synchronize it during the build.

---

# 14. GitHub and Project Integrations

The website should link to:

* Confii-go repository
* Latest release
* Issue tracker
* Discussions
* Contribution guide
* Security advisories
* Package documentation
* CI workflows
* Coverage reports
* OpenSSF evidence
* Release artifacts

## 14.1 Build-time metadata

Generate a local metadata file containing:

* Latest release
* Release date
* Repository URL
* Documentation URL
* Package URL
* Supported Go versions
* Licence
* Current compatibility information

Builds must remain reproducible.

External metadata retrieval must:

* Use timeouts
* Cache successful data
* Provide a checked-in fallback
* Avoid exposing credentials
* Avoid failing the full build because of temporary API errors

---

# 15. Security Requirements

## 15.1 Static-site security

Configure appropriate headers, including:

* Content Security Policy
* Strict Transport Security
* `X-Content-Type-Options`
* Referrer Policy
* Permissions Policy
* Frame restrictions using CSP `frame-ancestors`
* Cross-origin policies where suitable

Deploy a new Content Security Policy in report-only mode before enforcing it.

## 15.2 Dependency security

Required automated checks:

* Dependency vulnerability scanning
* Secret scanning
* Licence checks
* Lockfile integrity
* Static analysis
* Dependency-review checks for pull requests
* Automated dependency-update pull requests

## 15.3 Content safety

The website must never publish:

* Private keys
* Tokens
* Internal endpoints
* Real production secrets
* Unredacted debug output
* Personally identifying contributor information without permission

Example secrets must use unmistakably fake values.

## 15.4 Analytics privacy

Use Cloudflare Web Analytics or another privacy-respecting option.

Requirements:

* No advertising trackers
* No cross-site behavioural profiling
* No unnecessary cookies
* No collection of code snippets entered into demonstrations
* Privacy documentation matching actual behaviour

---

# 16. Deployment and Infrastructure

## 16.1 Hosting

Deploy the static website to Cloudflare Pages.

## 16.2 Build configuration

```text
Production branch: main
Build command: pnpm build
Output directory: build
```

## 16.3 Environments

Required environments:

### Local development

```text
http://localhost:3000
```

### Pull-request preview

Unique Cloudflare preview deployment.

### Production

```text
https://confii.dev
```

## 16.4 Deployment workflow

```text
Create branch
→ Open pull request
→ Run quality checks
→ Generate preview deployment
→ Review content and design
→ Approve and merge
→ Deploy to production
→ Run production smoke tests
```

## 16.5 Rollback

The team must be able to restore the previous successful production deployment without rebuilding the entire site.

## 16.6 Redirects

Maintain redirects in source control.

Redirects must be added whenever:

* A documentation route changes
* A blog slug changes
* A page is replaced
* A version is archived
* A subdomain is consolidated

---

# 17. CI/CD Quality Gates

Every pull request must run:

1. Dependency installation with frozen lockfile
2. TypeScript type checking
3. ESLint
4. Prettier verification
5. Markdown linting
6. Prose or terminology linting
7. Docusaurus production build
8. Broken internal-link detection
9. Broken image detection
10. External-link validation with retry and allowlist
11. Unit tests
12. Component tests
13. Accessibility tests
14. End-to-end smoke tests
15. Security scanning
16. Licence checks
17. Lighthouse checks for critical pages

A pull request must not be merged when:

* The production build fails
* Internal links are broken
* Required metadata is missing
* Accessibility has critical violations
* Type checks fail
* Security checks identify an unresolved high-risk issue

---

# 18. Testing Requirements

## 18.1 Unit testing

Test:

* Data transformation utilities
* Release metadata handling
* URL construction
* Version selection
* Search fallback
* Interactive demo logic
* Configuration examples
* Structured-data generation

## 18.2 Component testing

Test:

* Theme switching
* Navigation
* Mobile menu
* Code tabs
* Copy buttons
* Version banners
* Integration status cards
* Comparison tables
* Search interface

## 18.3 End-to-end testing

Use Playwright or equivalent.

Critical flows:

1. Open home page.
2. Navigate to quick start.
3. Search documentation.
4. Switch colour mode.
5. Copy installation command.
6. Open a versioned document.
7. Navigate from feature page to documentation.
8. View a release.
9. Open GitHub link.
10. Verify custom 404 behaviour.
11. Test mobile navigation.
12. Verify required redirects.

## 18.4 Accessibility testing

Use automated axe checks on:

* Home
* Documentation
* Blog article
* Comparison page
* Security page
* Search
* Mobile navigation
* 404 page

## 18.5 Visual regression

Capture stable reference screenshots for:

* Home light mode
* Home dark mode
* Documentation
* Blog
* Comparison table
* Mobile navigation
* Interactive configuration demo

---

# 19. Content Standards

## 19.1 Voice

The Confii voice must be:

* Technical
* Direct
* Calm
* Honest
* Helpful
* Evidence-based
* Confident without exaggeration

## 19.2 Terminology

Create and enforce a terminology glossary.

Preferred terms:

* Configuration management
* Configuration source
* Configuration layer
* Merge strategy
* Value origin
* Source tracking
* Drift
* Snapshot
* Secret store
* Provider
* Stable
* Experimental
* Deprecated

Avoid inconsistent capitalization or interchangeable terms for the same concept.

## 19.3 Documentation page template

Every procedural page should include:

1. Purpose
2. Prerequisites
3. Installation or setup
4. Complete example
5. Expected result
6. Error handling
7. Security considerations
8. Related documentation

## 19.4 Code examples

All important Go examples must:

* Compile
* Be formatted with `gofmt`
* Use the currently supported public API
* Include required imports
* Avoid obsolete versions
* Avoid real credentials
* Be tested in CI where practical

---

# 20. Feedback and Community Signals

Documentation pages should provide a lightweight feedback mechanism:

> Was this page helpful?

Options:

* Yes
* No
* Report an issue
* Suggest an edit

Do not use intrusive popups.

Where feedback collection requires an external service, disclose it and avoid collecting unnecessary personal information.

---

# 21. Analytics

Track only useful aggregate events:

* Documentation page views
* Search terms
* Searches returning no results
* Quick-start clicks
* Installation-command copies
* GitHub visits
* Release-link visits
* Blog engagement
* Broken-link reports
* Documentation feedback

Do not track:

* Configuration pasted into demos
* Code content
* Secret values
* Cross-site browsing behaviour
* Detailed individual user profiles

---

# 22. Initial Release Scope

## Phase 0 — Foundation

Deliver:

* Docusaurus TypeScript project
* Cloudflare Pages deployment
* `confii.dev` custom domain
* `www` redirect
* Basic design system
* Light and dark themes
* CI quality gates
* Core navigation
* SEO foundation
* Security headers
* Analytics
* 404 page

## Phase 1 — Public launch

Deliver:

* Premium home page
* Documentation structure
* Quick start
* Features page
* Integrations page
* Examples page
* Security page
* Trust centre
* Blog
* Releases page
* Community page
* GitHub integrations
* Search
* RSS feed
* Sitemap
* Social images
* `docs.confii.dev` redirect
* `blog.confii.dev` redirect

## Phase 2 — Credibility and discovery

Deliver:

* Comparison centre
* Migration guides
* Error catalogue
* Provider verification matrix
* Automated release data
* Benchmark methodology
* Algolia DocSearch
* Documentation feedback
* Contributor recognition
* Expanded technical articles

## Phase 3 — Ecosystem

Deliver:

* Interactive configuration demonstration
* Real playground feasibility
* Localization foundation
* Community showcases
* Adoption stories
* Integration catalogue expansion
* Embedded architecture explorer

---

# 23. Launch Content Requirements

The website must not launch with empty sections.

Minimum launch content:

* One polished home page
* At least 25 meaningful documentation pages
* Complete installation guide
* Complete quick-start guide
* At least 8 working examples
* Features overview
* Integrations overview
* Security page
* Trust Centre
* Release page
* Community page
* At least 3 substantial blog articles
* Confii versus basic-loader explanation
* One transparent comparison page
* Privacy and legal pages

Planned features must be clearly marked as planned and must not appear as currently available.

---

# 24. Definition of Done

The first production release is complete when:

1. `https://confii.dev` loads over HTTPS.
2. `www.confii.dev` redirects to the canonical domain.
3. `docs.confii.dev` redirects to `/docs/`.
4. `blog.confii.dev` redirects to `/blog/`.
5. The home page clearly explains Confii within its first viewport.
6. Installation is available within one click from every major page.
7. Documentation search works.
8. All required launch routes are implemented.
9. Light and dark modes are complete.
10. The website works at 320 px width.
11. All primary workflows are keyboard accessible.
12. The production build contains no broken internal links.
13. Critical code examples are verified in CI.
14. Preview deployments are created for pull requests.
15. Production deploys automatically from `main`.
16. Security headers are active and verified.
17. Preview deployments are not indexed.
18. Every page has appropriate metadata and canonical URLs.
19. Sitemap and RSS feeds are generated.
20. Lighthouse targets are met for critical pages.
21. Accessibility tests have no critical or serious unresolved violations.
22. The Trust Centre links to real evidence.
23. Comparison claims include sources and verification dates.
24. Unsupported or experimental features are clearly labelled.
25. A previous successful deployment can be restored.

---

# 25. Final Product Principle

Confii.dev must demonstrate the same qualities expected from the Confii project itself:

> **Predictable, transparent, secure, verifiable and developer-friendly.**

The website should not merely claim that Confii is trustworthy. Its documentation, comparisons, security information, release evidence, limitations and development process must allow visitors to verify that trust for themselves.
