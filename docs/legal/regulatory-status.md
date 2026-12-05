---
sidebar_position: 4
title: Regulatory Status & Security
---

# Regulatory Status & Security

**Last updated:** December 4, 2026

This page explains how vacs relates to the EU and Austrian rules for software and online services, and which security practices we follow voluntarily.

## 1. Non-Commercial Nature

vacs is a personal, non-commercial open-source project run by volunteer [core maintainers](https://github.com/vacs-project/vacs#core-maintainers) in Austria. There is no legal entity behind it. The software and the Official Servers are provided free of charge. We do not charge fees, show advertising, offer paid support, or monetize personal data, and no third party pays for the service in exchange for anything.

## 2. Regulatory Scope

Because the project is not remunerated and not carried out in the course of a commercial activity, we consider the following rules not applicable to vacs:

| Rule | Reason |
| --- | --- |
| NIS2 Directive (EU) 2022/2555, Austrian NISG 2026 | The Official Servers are not a publicly available electronic communications service, as such a service is by definition normally provided for remuneration. |
| European Electronic Communications Code (EU) 2018/1972, Austrian TKG 2021 | Same reason as for NIS2. |
| Cyber Resilience Act (EU) 2024/2847 | vacs is free and open-source software that is not monetized, so it is not made available on the market in the course of a commercial activity. |
| Product Liability Directive (EU) 2024/2853 | The Directive does not apply to free and open-source software developed or supplied outside the course of a commercial activity. |
| Digital Services Act (EU) 2022/2065 | The Official Servers are not an information society service, as such a service is normally provided for remuneration. |
| European Accessibility Act (EU) 2019/882 | The Act covers products and services supplied commercially to consumers. |

This is our own assessment. We will review it if the nature of the project changes, for example if it starts to receive funding tied to the service.

The rules that do apply are the GDPR and the Austrian Data Protection Act (see the [Privacy & Data Handling Policy](/legal/privacy-policy)), the Austrian Media Act (see the [Imprint](/legal/imprint)), and the rules on storing information on user devices under Section 165 TKG 2021, which vacs meets by using only a strictly necessary session cookie.

## 3. Contact Point

Authorities, users, and anyone else can reach the core maintainers at [privacy@vacs.network](mailto:privacy@vacs.network) for any matter concerning vacs or the Official Servers, including legal requests and reports of misuse. We accept messages in **English** and **German**.

Report security vulnerabilities through the channels in [Section 4](#4-security-practices) instead.

## 4. Security Practices

Although the Cyber Resilience Act does not apply to vacs, we follow many of the practices it requires of commercial manufacturers:

- **Coordinated vulnerability disclosure.** Our [security policy](https://github.com/vacs-project/vacs/security/policy) describes how to report a vulnerability, through a GitHub security advisory or by email to [security@vacs.network](mailto:security@vacs.network). Our contact details are also published in a [security.txt](https://vacs.network/.well-known/security.txt) file.
- **Signed releases.** Client releases and server images are signed with [cosign](https://github.com/sigstore/cosign), and client updates are verified by the built-in updater before they are installed. RPM packages are additionally signed with a GPG key.
- **Build provenance and SBOMs.** Release artifacts carry GitHub build attestations (SLSA provenance) and a software bill of materials (SBOM) in SPDX format.
- **Dependency checks.** Rust dependencies are checked for known vulnerabilities and license compliance in CI.
- **OpenSSF Best Practices.** We assess the project against the [OpenSSF Best Practices](https://www.bestpractices.dev/projects/17487) criteria for open-source security and maintenance. The badge below shows the level we reached; the [project page](https://www.bestpractices.dev/projects/17487) shows the current status.

[![OpenSSF Best Practices: passing](/img/openssf-best-practices.svg)](https://www.bestpractices.dev/projects/17487)

See [verifying releases](https://github.com/vacs-project/vacs/blob/main/docs/release-verification.md) for how to check signatures and attestations yourself.
