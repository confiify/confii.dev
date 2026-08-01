import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import CopyButton from "@site/src/components/CopyButton";
import ConfigDemo from "@site/src/components/ConfigDemo";
import styles from "./index.module.css";

const install = "go get github.com/confiify/confii-go/v2@latest";
const capabilities = [
  [
    "Layer",
    "Load files, environment variables, Git, HTTP, cloud sources, and defaults in a declared order.",
  ],
  [
    "Resolve",
    "Select environments and resolve secret placeholders without putting credentials in configuration files.",
  ],
  [
    "Prove",
    "Trace value origins, inspect override history, detect drift, and compare snapshots.",
  ],
  [
    "Operate",
    "Validate, reload transactionally, observe changes, roll back, and close owned resources safely.",
  ],
];
const ecosystem = [
  { name: "Go", status: "Production ready", tone: "stable" },
  { name: "Python", status: "In development", tone: "planned" },
  { name: "TypeScript", status: "In development", tone: "planned" },
  { name: "Rust", status: "In development", tone: "planned" },
];

export default function Home(): ReactNode {
  return (
    <Layout
      title="Complete configuration management"
      description="Confii manages the complete configuration lifecycle. Confii Go is production-ready; Python, TypeScript, and Rust implementations are in development."
    >
      <main>
        <header className={styles.hero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div>
                <p className="eyebrow">
                  Confii ecosystem - Go production ready
                </p>
                <Heading as="h1">
                  Configuration you can explain before it surprises you.
                </Heading>
                <p className={styles.lede}>
                  Load, merge, validate, resolve secrets, trace origins, detect
                  drift, and recover across the complete configuration
                  lifecycle.
                </p>
                <div className={styles.actions}>
                  <Link
                    className="button button--primary button--lg"
                    to="/docs/getting-started/quick-start/"
                  >
                    Get started
                  </Link>
                  <Link
                    className="button button--secondary button--lg"
                    href="https://github.com/confiify/confii-go"
                  >
                    View on GitHub {"->"}
                  </Link>
                </div>
                <div className="installCommand">
                  <code>{install}</code>
                  <CopyButton value={install} label="Copy install command" />
                </div>
                <p className={styles.compatibility}>
                  <span>Stable v2.1.0</span>
                  <span>Go 1.25+</span>
                  <Link to="/docs/getting-started/project-status/">
                    Compatibility
                  </Link>
                </p>
              </div>
              <div
                className="terminal"
                aria-label="Confii quick-start terminal"
              >
                <div className="terminalBar">
                  <span />
                  <span />
                  <span />
                  <b>confii plan</b>
                </div>
                <pre>
                  <code>{`$ confii plan\nenvironment  production\n\n01  config/default.yaml\n02  config/production.yaml\n03  MYAPP_*\n\n[ok] configuration valid\n[ok] secrets redacted\n[ok] 3 layers - 0 conflicts`}</code>
                </pre>
              </div>
            </div>
          </div>
        </header>
        <section className="proofStrip" aria-label="Verified project controls">
          <div className="container proofGrid">
            <span>
              <strong>90%+</strong> statement coverage policy
            </span>
            <span>
              <strong>80%+</strong> branch coverage gate
            </span>
            <span>
              <strong>MIT</strong> licensed
            </span>
            <span>
              <strong>SBOM</strong> + provenance releases
            </span>
          </div>
        </section>
        <section className="section container splitSection">
          <div>
            <p className="eyebrow">Beyond loading</p>
            <Heading as="h2">
              A loader gets values in. Confii keeps them trustworthy.
            </Heading>
          </div>
          <p className="sectionLead">
            Production configuration is a living system: sources disagree,
            secrets expire, files change, and operators need answers. Confii
            models those transitions explicitly instead of leaving lifecycle
            logic scattered through application code.
          </p>
        </section>
        <section className="section container">
          <div className="sectionHeading">
            <div>
              <p className="eyebrow">Complete lifecycle</p>
              <Heading as="h2">Four jobs. One coherent model.</Heading>
            </div>
            <Link to="/features/">Explore all capabilities {"->"}</Link>
          </div>
          <div className="cardGrid">
            {capabilities.map(([title, text], index) => (
              <article className="capabilityCard" key={title}>
                <span>0{index + 1}</span>
                <Heading as="h3">{title}</Heading>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section container">
          <ConfigDemo />
        </section>
        <section className="section ecosystemSection">
          <div className="container">
            <div className="sectionHeading">
              <div>
                <p className="eyebrow">One configuration ecosystem</p>
                <Heading as="h2">
                  Designed to carry the same mental model across languages.
                </Heading>
              </div>
              <p>Availability is stated plainly.</p>
            </div>
            <div className="ecosystemGrid">
              {ecosystem.map((item) => (
                <article key={item.name}>
                  <div className="languageMark">{item.name.slice(0, 2)}</div>
                  <Heading as="h3">Confii {item.name}</Heading>
                  <span className={`status status--${item.tone}`}>
                    {item.status}
                  </span>
                  {item.name === "Go" ? (
                    <p>
                      Full lifecycle implementation with CLI, typed
                      configuration, providers, tests, and release evidence.
                    </p>
                  ) : (
                    <p>
                      Public implementation is being developed. No
                      production-readiness claim is made.
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section container comparisonSection">
          <div>
            <p className="eyebrow">The useful distinction</p>
            <Heading as="h2">
              Loading is an event. Management is a lifecycle.
            </Heading>
            <p>
              Basic loaders answer "what is the value?" Confii also answers
              where it came from, whether it is valid, what changed, and how to
              recover.
            </p>
            <Link className="textLink" to="/compare/">
              See the evidence-based comparison {"->"}
            </Link>
          </div>
          <div
            className="miniTable"
            role="table"
            aria-label="Confii versus a basic loader"
          >
            {[
              "Multiple sources|Load|Load",
              "Typed validation|Add-ons|Built in",
              "Value origin|Rare|Tracked",
              "Transactional reload|Varies|Built in",
              "Drift and rollback|No|Built in",
            ].map((row) => {
              const [feature, loader, confii] = row.split("|");
              return (
                <div role="row" key={feature}>
                  <span role="cell">{feature}</span>
                  <span role="cell">{loader}</span>
                  <strong role="cell">{confii}</strong>
                </div>
              );
            })}
          </div>
        </section>
        <section className="section securityBand">
          <div className="container splitSection">
            <div>
              <p className="eyebrow">Verifiable by design</p>
              <Heading as="h2">
                Trust is a trail of evidence, not a badge wall.
              </Heading>
            </div>
            <div>
              <p>
                Confii Go documents its threat model, requires race and negative
                tests, scans dependencies, and publishes checksums, SBOMs,
                Sigstore bundles, and SLSA provenance with releases.
              </p>
              <div className={styles.actions}>
                <Link className="button button--primary" to="/trust/">
                  Open trust centre
                </Link>
                <Link className="button button--secondary" to="/security/">
                  Security policy
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section container">
          <div className="sectionHeading">
            <div>
              <p className="eyebrow">Start where you are</p>
              <Heading as="h2">
                A short path from first run to production.
              </Heading>
            </div>
          </div>
          <div className="resourceGrid">
            <Link to="/docs/getting-started/quick-start/">
              <span>01</span>
              <Heading as="h3">Five-minute start</Heading>
              <p>
                Create a typed Go service with environment-aware configuration.
              </p>
            </Link>
            <Link to="/examples/">
              <span>02</span>
              <Heading as="h3">Runnable examples</Heading>
              <p>
                See overrides, cloud sources, Vault, reload, drift, and testing
                patterns.
              </p>
            </Link>
            <Link to="/docs/operations/production-checklist/">
              <span>03</span>
              <Heading as="h3">Production checklist</Heading>
              <p>
                Review context, validation, secrets, operations, and
                supply-chain controls.
              </p>
            </Link>
          </div>
        </section>
        <section className="section container updatesGrid">
          <article>
            <p className="eyebrow">Latest release</p>
            <Heading as="h2">Confii Go v2.1.0</Heading>
            <p>
              Value resolvers, visual onboarding, local readiness gates, and
              transactional resolver safety.
            </p>
            <Link to="/releases/">Release notes {"->"}</Link>
          </article>
          <article>
            <p className="eyebrow">From the blog</p>
            <Heading as="h2">Why Go needs configuration management</Heading>
            <p>
              The operational gap between reading a file and managing
              configuration throughout a service lifetime.
            </p>
            <Link to="/blog/why-go-needs-configuration-management/">
              Read the article {"->"}
            </Link>
          </article>
        </section>
        <section className="finalCta">
          <div className="container">
            <p className="eyebrow">Predictable by construction</p>
            <Heading as="h2">Make configuration behavior visible.</Heading>
            <p>
              Start with Confii Go today. Follow the other language
              implementations as the ecosystem grows.
            </p>
            <div className={styles.actions}>
              <Link
                className="button button--primary button--lg"
                to="/docs/getting-started/installation/"
              >
                Install Confii
              </Link>
              <Link
                className="button button--secondary button--lg"
                to="/community/"
              >
                Join the community
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
