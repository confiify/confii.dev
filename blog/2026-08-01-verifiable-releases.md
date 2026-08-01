---
slug: designing-verifiable-open-source-releases
title: Designing verifiable open-source releases
description: A release should connect source, build process, artifact, dependencies, and verification instructions.
authors: [confii_team]
tags: [security, releases, engineering]
image: /social/confii-social-card.png
---

"Download the latest binary" is convenient advice, but it leaves important questions unanswered. Which source produced it? What dependencies are inside? Was the tag mutable? Can another party verify the build identity?

<!-- truncate -->

A verifiable release turns those questions into artifacts and repeatable checks.

## Start with an immutable identity

The release version, Git tag, source commit, module path, and CLI-reported version should agree. Tags should be signed and protected from mutation. Breaking public API changes belong in a new major module path with an explicit migration guide.

Confii Go uses API compatibility checks against the latest stable release so accidental incompatibility is caught before packaging.

## Describe what is inside

An SBOM inventories packages and versions. A checksum connects the downloaded archive to the published release set. OpenVEX records narrow vulnerability status decisions with technical justification instead of hiding scanner output.

These artifacts answer different questions; none replaces the others.

## Attest how it was built

Provenance connects an artifact to its repository and build workflow. Sigstore bundles support identity-based verification. Reproducible build checks add another useful signal by producing byte-identical CLI outputs from declared inputs.

Verification still has a trust root. A user must validate the repository identity, tag, workflow, and expected artifact before accepting the result.

## Keep controls executable

A prose release policy is useful only when automation enforces it. Dependency review, static analysis, vulnerability scanning, secret scanning, fuzzing, licence checks, API compatibility, reproducibility, SBOM interoperability, and artifact validation should run in CI with pinned tools.

Exceptions should be narrow, visible, and machine-readable where possible.

## Publish the verification path

Users should not reverse-engineer filenames and commands. Release notes should link checksums, SBOMs, provenance, bundles, breaking changes, and upgrade steps. The site should cache release metadata so a temporary API failure cannot break documentation builds.

Trust comes from a connected trail: source, review, workflow, artifact, metadata, and instructions. The website's role is to make that trail easy to inspect without overstating what it proves.

[Open the trust centre](/trust/) - [Review releases](/releases/)
