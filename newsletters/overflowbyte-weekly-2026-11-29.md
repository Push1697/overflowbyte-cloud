---
title: "Lambda Orchestrates MicroVMs, Linux 7.4-rc4 and re:Invent 2026 — OverflowByte Weekly, Nov 23 – 29, 2026"
subtitle: "Year-long Lambda durable workflows, AWS authorization for AI agents, Flux GitOps on Azure Fleet Manager, a busy kernel week, three new CISA KEV entries and the new CKNE certification."
tags: ["devops-weekly-updates", "aws", "kubernetes", "linux-security-updates", "ai-agents", "newsletter"]
series: "OverflowByte Weekly"
date: "29 Nov 2026"
cover: "/static/newsletter/2026-11-29-banner.svg"
---

![OverflowByte Weekly #12 — Nov 23 – 29, 2026](/static/newsletter/2026-11-29-banner.svg)

*The week before re:Invent is never quiet. AWS shipped durable MicroVM orchestration for Lambda and a new way to govern what AI agents can touch, Azure brought Flux GitOps to fleets of clusters, the Linux kernel had an unusually large release candidate, and CISA added three actively exploited flaws to its catalogue.*

---

## In this issue

1. **Cloud & DevOps**: Lambda durable functions orchestrate MicroVMs, a 30-minute Lambda timeout, Enterprise-Managed Authorization for AI agents, Flux GitOps on Azure Kubernetes Fleet Manager
2. **Linux & Server Management**: Linux 7.4-rc4 and seven stable kernel updates, in-tree AI agent skills headed for 7.5, three new CISA KEV entries
3. **Career & Learning**: Linux Foundation Cyber Week discounts, the new CKNE certification, the skills hiring managers want
4. **Tech News & Strategy**: AWS re:Invent 2026, Google's agentic SOC, Red Hat and Microsoft's hybrid expansion
5. **AI / Automation in DevOps**: AWS DevOps Agent sandboxes and org-wide scope, agentic Airflow and the cost of stalled AI projects

---

## 1. Cloud & DevOps

- **Lambda now orchestrates MicroVMs with durable functions**:
  [AWS Lambda can now orchestrate MicroVMs with Lambda durable functions](https://aws-news.com/article/2026-11-25-aws-lambda-now-supports-orchestrating-microvms-with-lambda-durable-functions), adding checkpointing, retries and fault-tolerant workflows that can run for **up to one year**, through the TypeScript and Python SDKs. It's a good fit for CI/CD job orchestration and long-running security scanners.
  - In its [November 24 weekly roundup](https://aws.amazon.com/blogs/aws/aws-weekly-roundup-local-zone-in-bogota-30-minute-lambda-timeout-and-more-november-24-2026/), AWS also highlighted a **30-minute Lambda timeout** (double the previous limit), GPU support for Lambda, and a new **AWS Local Zone in Bogotá** supporting EKS, ECS and EC2 C7i, M7i and R7i instances.
- **Enterprise-Managed Authorization (EMA) for AI agents**:
  AWS introduced [Enterprise-Managed Authorization](https://www.xcademia.com/news/aws-introduces-enterprise-managed-authorization-to-secure-ai-agent-access-to-cloud-resources) to govern how AI agents reach cloud resources. It works with your existing identity provider (such as Okta), short-lived OAuth tokens, IAM roles and the AWS MCP Server, and logs a full audit trail to CloudTrail.
- **Multi-cluster Kubernetes and GitOps on Azure**:
  Microsoft opened public previews of [Flux GitOps integration with Azure Kubernetes Fleet Manager](https://techcommunity.microsoft.com/blog/azurearcblog/simplify-kubernetes-operations-with-upgrade-insights-and-gitops-with-azure-kuber/4569134) — Git and OCI reconciliation combined with fleet-wide placement policies — and **Upgrade Insights for Azure Arc-enabled Kubernetes**, which flags deprecated APIs and Pod Disruption Budget risks before a cluster upgrade.

---

## 2. Linux & Server Management

- **Linux 7.4-rc4 and synchronized stable updates**:
  Linus Torvalds released [Linux 7.4-rc4](https://www.phoronix.com/news/Linux-7.4-rc4-Released) on November 22, calling it an unusually large release candidate, driven by AI- and LLM-generated bug reports and fixes. Roughly half of the changes touch drivers: GPU, networking, NVMe and USB.
  - On November 23, maintainers published stable updates on [kernel.org](https://www.kernel.org/) across every active branch: **7.3.6**, **6.18.65**, **6.12.119**, **6.6.163**, **6.1.193**, **5.15.226** and **5.10.275**. Check which one your distribution tracks:
    ```bash
    uname -r
    ```
- **In-tree AI agent skills headed for Linux 7.5**:
  Kernel maintainer Sasha Levin plans to submit an `agents/skills` directory to mainline during the late-December [Linux 7.5 merge window](https://www.phoronix.com/news/Linux-AI-Agent-Skills-Ready). It gives AI agents standard instructions for tagging `Fixes:` and stable commits, finding duplicate bug reports, drafting commit messages and writing KUnit tests.
- **Three new CISA KEV entries**:
  On November 27, CISA added three actively exploited flaws to its [Known Exploited Vulnerabilities (KEV) Catalog](https://www.cisa.gov/news-events/alerts/2026/11/27/cisa-adds-three-known-exploited-vulnerabilities-catalog), including **CVE-2026-120705**, an XML injection vulnerability in OSGeo GeoServer. If you run GeoServer, patch it before anything else this week.

---

## 3. Career & Learning

- **Linux Foundation Cyber Week deals (Nov 27 – Dec 4)**:
  [Linux Foundation Education](https://www.linuxfoundation.org/blog/linux-foundation-newsletter-november-2026) is running discounts of up to **65% off** training and certifications until December 4.
- **New: Certified Kubernetes Network Engineer (CKNE)**:
  The performance-based [CKNE certification](https://training.linuxfoundation.org/certification/certified-kubernetes-network-engineer-ckne/) is a 2-hour exam covering CNI plugins, Gateway API, CoreDNS, NetworkPolicies and mTLS, network observability, and packet-level Linux troubleshooting with `iptables`, `ip` and `tcpdump`. If you're preparing, start with [Kubernetes Services, from ClusterIP to Ingress](/blog/kubernetes-services-clusterip-nodeport-loadbalancer-ingress).
- **The skills in demand right now**:
  Enterprise hiring is converging on three areas: production Kubernetes networking, governance of hybrid and multi-cluster estates, and securing AI agent access with OAuth/OIDC and Model Context Protocol (MCP) guardrails.

---

## 4. Tech News & Strategy

- **AWS re:Invent 2026 starts November 30**:
  More than 60,000 attendees are in Las Vegas (Nov 30 – Dec 4) for [AWS re:Invent 2026](https://www.aboutamazon.com/news/aws/what-is-aws-reinvent). Its 2,200+ sessions centre on moving AI agents from pilot to production, agentic security, Amazon Bedrock, and AWS's AI development tool Kiro.
- **Google named a 2026 Gartner Magic Quadrant Leader for SIEM**:
  On November 24, [Google Cloud](https://cloud.google.com/blog/products/identity-security/google-is-named-a-leader-in-the-2026-gartner-magic-quadrant-for-siem) highlighted its push towards an "agentic SOC" with Google Security Operations and Gemini — including an autonomous Threat Hunting agent that cuts day-long historical telemetry hunts to under an hour.
- **Red Hat and Microsoft expand hybrid cloud**:
  [Red Hat](https://www.redhat.com/en/blog/friday-five-november-20-2026-red-hat) and Microsoft expanded OpenShift Virtualization on Azure for near-bare-metal VM performance alongside containers, brought IBM and Red Hat's Lightwell Network vulnerability remediations to Microsoft Marketplace, and opened a new APAC AI Centre of Excellence in Singapore.

---

## 5. AI / Automation in DevOps

- **AWS DevOps Agent adds isolated sandboxes and org-wide scope**:
  The [November update for AWS DevOps Agent](https://aws.amazon.com/blogs/mt/this-month-in-aws-devops-agent-november-2026/) adds AWS Organizations support, real-time investigation summaries in Slack and Microsoft Teams, MCP client integration, and nine automatic CloudWatch metrics in the `AWS/AIDevOps` namespace. A new **Sandbox** preview gives the agent an ephemeral, isolated Linux environment where it can write and run read-only diagnostic code for log analysis and metric correlation.
- **Agentic workflows, and the real cost problem**:
  Google Cloud added agentic capabilities to [Managed Service for Apache Airflow](https://docs.cloud.google.com/release-notes) on November 26. Meanwhile, cost is still the biggest operational hurdle: a recent VentureBeat survey highlighted by Red Hat found that enterprises blame stalled AI projects on **cost overruns three times as often** as on compute shortages.

---

## From OverflowByte this week

- **[Chrome shows the padlock, the app fails: the TLS handshake, step by step](/blog/tls-handshake-missing-intermediate-certificate)** — a renewed certificate, one missing intermediate, and forty-seven minutes of failed payments.
- **[Pods running, app down: Kubernetes Services, from ClusterIP to Ingress](/blog/kubernetes-services-clusterip-nodeport-loadbalancer-ingress)** — and the one-character label typo that leaves a Service with nowhere to send traffic.

Both come with a video on the [OverflowByte YouTube channel](https://www.youtube.com/@overflowbyte).

---

*Found this useful? Share it with a fellow infrastructure engineer, and join us next Sunday for the next breakdown of cloud architecture, Linux internals and systems reliability.*
