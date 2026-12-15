import { education, fptPeriod, profile } from './portfolio';

export const homepageData = {
  "meta": {
    "title": "Kyaw Zin Thant — Senior Full Stack Engineer",
    "description": "Senior Full Stack Engineer architecting distributed insurance workflows, AI document pipelines, and fault-tolerant web platforms.",
    "url": "https://kyawzinthant.dev"
  },
  "hero": {
    "name": profile.name,
    "role": `${profile.title} at CoverGo`,
    "summary": profile.tagline,
    "location": profile.location,
    "status": `Open to senior roles & technical collaborations · ${profile.timezone}`,
    "links": [
      {
        "label": "See my work",
        "href": "#work"
      },
      {
        "label": "Hire me",
        "href": "#contact"
      },
      {
        "label": "Resume",
        "href": "/resume.pdf"
      },
      {
        "label": "GitHub",
        "href": profile.github
      },
      {
        "label": "LinkedIn",
        "href": profile.linkedin
      }
    ],
    "metrics": [
      {
        "value": `${profile.yearsExperience} years`,
        "label": "Shipping production systems"
      },
      {
        "value": "Temporal",
        "label": "Distributed workflow orchestration"
      },
      {
        "value": "4 domains",
        "label": "Insurtech, Auto, EdTech, Telco"
      },
      {
        "value": "AWS & Scrum",
        "label": "Data Engineering, Cloud Dev & Terraform"
      }
    ]
  },
  "selectedWork": [
    {
      "id": "covergo",
      "domain": "Insurtech",
      "title": "Apeiron Distribution Platform · CoverGo",
      "role": "Senior Full Stack Engineer",
      "period": "Dec 2025 – Present",
      "location": profile.location,
      "summary": "I helped establish Apeiron’s monorepo and built the platform alongside the CoverGo team. My work spans insurance applications, policy issuance, AI document extraction, task scheduling, audit history, and releases to UAT and production.",
      "bullets": [
        "Built Policy Issuance end to end, including contract validation, premium schedules, shipment tracking, generated letters, and automated reminders.",
        "Built document classification and splitting, a job ledger for distributed workers, and a shared OCR-to-form field mapper.",
        "Delivered carrier offer workflows, eSign lifecycle integration, task scheduling, and in-app and email notifications.",
        "Built an embedded case assistant with role-scoped live case data and integrated in-person meeting audio transcription.",
        "Built tenant audit trails and field-level change history, and supported UAT and production releases."
      ],
      "architectureFlow": [
        "Document Upload",
        "Classification & Split",
        "Temporal Job Ledger",
        "Schema OCR Mapper",
        "Vue 3 Form & Audit Trail"
      ],
      "stack": [
        "Vue 3",
        "TypeScript",
        "Pinia",
        "NestJS",
        "Temporal",
        "PostgreSQL",
        "Redis",
        "Nx",
        "Playwright"
      ],
      "caseStudy": {
        "title": "Rebuilding the OCR-to-form mapper",
        "href": "/case-studies/ocr-form-mapper",
        "outcome": "Replaced brittle, form-specific parsing with a shared schema-driven mapper and distributed job ledger—turning weeks of custom form integration into declarative configuration."
      }
    },
    {
      "id": "manheim",
      "domain": "Automotive",
      "title": "Workbench — Manheim · Cox Automotive",
      "subtitle": "via FPT Software",
      "role": "Senior Full Stack Developer",
      "period": fptPeriod,
      "location": "Vietnam",
      "summary": "Dealer operations platform supporting high-volume auction, lane management, and inventory workflows for Manheim / Cox Automotive.",
      "bullets": [
        "Led the Datadog to New Relic observability migration for Workbench, codifying monitors in Terraform and routing critical incidents to PagerDuty.",
        "Built full-stack features for Sale Setup Tool+, auction lanes, and dealer inventory assignment.",
        "Designed and maintained AWS microservices using EC2, Lambda, SQS, and RDS.",
        "Led the SAML to Okta authentication migration and the Jenkins to GitHub Actions CI/CD migration with zero production downtime."
      ],
      "architectureFlow": [
        "React Client",
        "Okta Auth",
        "Spring Boot & AWS (EC2 / Lambda / SQS)",
        "MySQL (RDS)",
        "New Relic & PagerDuty"
      ],
      "stack": [
        "Java",
        "Spring Boot",
        "React",
        "MySQL",
        "AWS",
        "Terraform",
        "New Relic"
      ],
      "caseStudy": {
        "title": "Workbench monitoring migration from Datadog to New Relic",
        "href": "/case-studies/workbench-monitoring-migration",
        "outcome": "Migrated production alerting across AWS microservices with zero coverage gaps, moving all alert definitions into version-controlled Terraform modules."
      }
    },
    {
      "id": "amdon",
      "domain": "EdTech",
      "title": "Multi-tenant EdTech platforms · Amdon Consulting",
      "role": "Senior Backend Developer",
      "period": "Oct 2018 – Nov 2021",
      "summary": "Backend services and cloud infrastructure powering PageWerkz, ClassWerkz, and STEMWerkz across interactive digital publishing and multi-tenant classrooms.",
      "bullets": [
        "Designed relational database schemas and built scalable RESTful APIs supporting multi-tenant classroom and assessment workflows.",
        "Built and managed serverless publishing pipelines and backend workloads using AWS Lambda.",
        "Integrated subscription billing workflows with Stripe and supported high-concurrency student and educator traffic."
      ],
      "architectureFlow": [
        "Multi-Tenant Client",
        "REST API Layer",
        "AWS Lambda Workers",
        "Relational DB & Stripe"
      ],
      "stack": [
        "Node.js",
        "AWS Lambda",
        "REST APIs",
        "SQL",
        "Stripe"
      ]
    }
  ],
  "technologies": [
    "Vue 3",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "Express",
    "Temporal",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "MongoDB",
    "AWS",
    "Terraform",
    "Docker",
    "Kubernetes",
    "GitHub Actions",
    "Playwright",
    "New Relic"
  ],
  "valueAreas": [
    {
      "area": "Workflow & AI orchestration",
      "description": "Durable multi-step Temporal workflows, distributed worker job ledgers, OCR document extraction, and role-scoped LLM case assistants."
    },
    {
      "area": "Enterprise full-stack delivery",
      "description": "Type-safe monorepos across Vue 3, React, NestJS, and Spring Boot engineered for strict tenant isolation and field-level auditability."
    },
    {
      "area": "Zero-downtime migrations & infra",
      "description": "SAML to Okta auth, Jenkins to GitHub Actions CI/CD, Datadog to New Relic observability, and Terraform-managed AWS infrastructure."
    },
    {
      "area": "EdTech & multi-tenant SaaS",
      "description": "PageWerkz, ClassWerkz, and STEMWerkz, including serverless AWS Lambda publishing, Stripe billing, and multi-tenant classroom platforms."
    }
  ],
  "howIWork": {
    "principles": [
      {
        "title": "Reproduce before changing",
        "detail": "I use Claude Code daily as an engineering assistant to trace unfamiliar codepaths and write a failing test first, verifying it catches the bug before touching implementation code."
      },
      {
        "title": "Design for failure",
        "detail": "Distributed workers, external APIs, and OCR pipelines fail in production; I build idempotent jobs, audit trails, and clear recovery states by default."
      },
      {
        "title": "Automate the path to production",
        "detail": "Infrastructure as code in Terraform, repeatable CI/CD in GitHub Actions, and automated end-to-end checks in Playwright."
      },
      {
        "title": "Leave the codebase clearer than I found it",
        "detail": "Documenting architectural decisions, simplifying shared TypeScript contracts, and helping teammates ship faster without regressions."
      }
    ],
    "tools": [
      "Claude Code",
      "Playwright",
      "Terraform",
      "GitHub Actions",
      "Kubernetes",
      "Jira",
      "Slack"
    ]
  },
  "credentials": {
    "education": {
      "degree": education.degree,
      "institution": `${education.school}, ${education.country}`
    },
    "certifications": [
      "AWS Data Engineering Nanodegree (Udacity)",
      "AWS Cloud Developer Nanodegree (Udacity)",
      "Scrum Methodologies Certification"
    ]
  },
  "writing": [
    {
      "title": "In the Age of Perfection, Authenticity is the New Luxury",
      "platform": "Medium",
      "href": "https://medium.com/@kyawzinthant_78709"
    },
    {
      "title": "The Death of the Keyboard Warrior",
      "platform": "Medium",
      "href": "https://medium.com/@kyawzinthant_78709"
    }
  ],
  "contact": {
    "heading": "Building something ambitious?",
    "summary": "I’m open to senior full stack roles, architecture consulting, and technical collaborations. Remote-friendly from Ho Chi Minh City, Vietnam.",
    "email": profile.email,
    "links": [
      {
        "label": "Email",
        "href": `mailto:${profile.email}`
      },
      {
        "label": "Download resume",
        "href": "/resume.pdf"
      },
      {
        "label": "GitHub",
        "href": profile.github
      },
      {
        "label": "LinkedIn",
        "href": profile.linkedin
      },
      {
        "label": "Medium",
        "href": "https://medium.com/@kyawzinthant_78709"
      }
    ]
  }
};
