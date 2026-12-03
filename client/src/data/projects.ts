import type { TProject } from "@/types/portfolio";

// Static project content recovered from the production portfolio export.
// Public demo credentials are intentionally excluded.
export const projectsData: TProject[] = [
  {
    "id": "cmusg2wmm003c1vhthfogijb1",
    "name": "Tollbooth AI — Multi-Tenant LLM Gateway & AI Governance Platform",
    "slug": "tollbooth-ai",
    "shortDescription": "A multi-tenant LLM gateway that provides secure AI access control, usage tracking, cost management, and governance features for AI applications.",
    "fullDescription": "Tollbooth AI is a backend-focused AI infrastructure platform designed to manage and govern LLM usage across multiple tenants. The platform provides secure API access, tenant isolation, role-based permissions, provider routing, usage metering, and cost attribution.\nThe system was designed around production backend concepts including asynchronous processing, event-driven architecture, database modeling, authentication, authorization, and scalable API design. Kafka-based event processing handles usage tracking and audit workflows separately from the main request lifecycle.",
    "purpose": "To simplify the management of AI infrastructure by providing developers and organizations with secure, observable, and cost-controlled access to large language models.",
    "targetUsers": "AI application developers, SaaS companies Engineering teams integrating LLM APIs Organizations requiring AI usage governance",
    "uniqueCapabilities": null,
    "techStack": [
      "TypeScript",
      "Next.js",
      "NestJS",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Kafka",
      "pgVector",
      "Docker",
      "REST API",
      "RBAC"
    ],
    "liveLink": "https://tollbooth-ai.vercel.app/dashboard",
    "githubLink": "https://github.com/shahariarshawon/tollbooth-ai",
    "clientGithubLink": null,
    "backendGithubLink": null,
    "demoCredentials": null,
    "authenticationDetails": null,
    "isFeatured": true,
    "isEnabled": true,
    "order": 1,
    "images": [
      {
        "id": "cmusgxai0006i1vhtymy7zmz8",
        "url": "/images/projects/tollbooth-ai.png",
        "altText": "Tollbooth AI — Multi-Tenant LLM Gateway & AI Governance Platform",
        "fileType": "IMAGE",
        "order": 1
      }
    ],
    "features": [
      {
        "id": "cmusgxarz006j1vhtrea0edxo",
        "title": "Multi-tenant architecture",
        "text": "",
        "type": "backend",
        "order": 1
      },
      {
        "id": "cmusgxarz006k1vhtpzcewmw1",
        "title": "API key management",
        "text": "",
        "type": "backend",
        "order": 2
      },
      {
        "id": "cmusgxarz006l1vht3nsl3ley",
        "title": "JWT authentication",
        "text": "",
        "type": "backend",
        "order": 3
      },
      {
        "id": "cmusgxarz006m1vhtl36a9izg",
        "title": "Role-based access control",
        "text": "",
        "type": "backend",
        "order": 4
      },
      {
        "id": "cmusgxarz006n1vhtxnuog6i4",
        "title": "Rate limiting",
        "text": "",
        "type": "backend",
        "order": 5
      },
      {
        "id": "cmusgxarz006o1vhtfz5wss5x",
        "title": "Budget enforcement",
        "text": "",
        "type": "backend",
        "order": 6
      },
      {
        "id": "cmusgxarz006p1vht0j2j9372",
        "title": "Provider routing",
        "text": "",
        "type": "backend",
        "order": 7
      },
      {
        "id": "cmusgxarz006q1vht8jz1qfot",
        "title": "Usage metering",
        "text": "",
        "type": "backend",
        "order": 8
      },
      {
        "id": "cmusgxarz006r1vhtwyynea1t",
        "title": "Audit logging",
        "text": "",
        "type": "backend",
        "order": 9
      },
      {
        "id": "cmusgxarz006s1vht2hy15rid",
        "title": "PostgreSQL schema design",
        "text": "",
        "type": "database",
        "order": 10
      },
      {
        "id": "cmusgxarz006t1vhtqfswa4an",
        "title": "Prisma ORM",
        "text": "",
        "type": "database",
        "order": 11
      },
      {
        "id": "cmusgxarz006u1vhteraz2ors",
        "title": "Relational data modeling",
        "text": "",
        "type": "database",
        "order": 12
      },
      {
        "id": "cmusgxarz006v1vhtvq2wnlha",
        "title": "Usage tracking tables",
        "text": "",
        "type": "database",
        "order": 13
      },
      {
        "id": "cmusgxarz006w1vhtuzquupao",
        "title": "Tenant isolation",
        "text": "",
        "type": "database",
        "order": 14
      },
      {
        "id": "cmusgxarz006x1vhtkj9fwnr6",
        "title": "Docker containerization",
        "text": "",
        "type": "devops",
        "order": 15
      },
      {
        "id": "cmusgxarz006y1vhtxpptdbdz",
        "title": "Environment-based configuration",
        "text": "",
        "type": "devops",
        "order": 16
      },
      {
        "id": "cmusgxarz006z1vht15jtekyr",
        "title": "Service deployment workflow",
        "text": "",
        "type": "devops",
        "order": 17
      }
    ],
    "challenges": [
      {
        "id": "cmusgxb1s00701vhtsikwfv65",
        "challenge": "Managing usage tracking without slowing down LLM requests.",
        "solution": "Implemented Kafka-based asynchronous processing to move metering and audit operations outside the main request flow.",
        "order": 1
      },
      {
        "id": "cmusgxb1s00711vhtskn34oyq",
        "challenge": "Supporting multiple tenants securely.",
        "solution": "Designed tenant-aware authentication, authorization, API keys, and access-control layers.",
        "order": 2
      }
    ],
    "improvements": [
      {
        "id": "tollbooth-imp-1",
        "improvement": "Add automatic provider failover policies and circuit-breaker routing when an upstream LLM provider experiences elevated latency or rate limits.",
        "order": 1
      },
      {
        "id": "tollbooth-imp-2",
        "improvement": "Introduce real-time streaming token metering via Server-Sent Events and customizable per-tenant anomaly alerts for unexpected spend spikes.",
        "order": 2
      },
      {
        "id": "tollbooth-imp-3",
        "improvement": "Provide semantic response caching backed by pgVector to reduce repeated inference costs for common prompts.",
        "order": 3
      }
    ]
  },
  {
    "id": "cmusglwxy00561vhty49rvv89",
    "name": "Rise Together — Recruitment Automation Platform",
    "slug": "rise-together-recruitment-automation-platform",
    "shortDescription": "A workflow automation platform that streamlines recruitment processes from candidate applications to evaluation and interview stages.",
    "fullDescription": "Rise Together Recruitment Platform is a backend-driven recruitment automation system designed to organize and automate hiring workflows.\nThe platform manages candidate applications, eligibility checking, scoring, project evaluation, notifications, and interview scheduling through a structured stage-based workflow.\nThe backend focuses on API design, authentication, database management, workflow automation, and production deployment practices.",
    "purpose": "To reduce manual recruitment effort by creating a structured digital workflow for managing candidates and hiring stages.",
    "targetUsers": "Recruitment teams, Organizations managing candidate pipelines, Hiring managers",
    "uniqueCapabilities": null,
    "techStack": [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Docker",
      "REST API",
      "Authentication",
      "Workflow Automation",
      "Linux",
      "VPS Deployment"
    ],
    "liveLink": "https://www.risetogetherbd.com",
    "githubLink": null,
    "clientGithubLink": null,
    "backendGithubLink": null,
    "demoCredentials": null,
    "authenticationDetails": null,
    "isFeatured": true,
    "isEnabled": true,
    "order": 2,
    "images": [
      {
        "id": "cmusgxrns00771vhtntcqdbr0",
        "url": "/images/projects/rise-together.png",
        "altText": "Rise Together — Recruitment Automation Platform",
        "fileType": "IMAGE",
        "order": 1
      }
    ],
    "features": [
      {
        "id": "cmusgxrxl00781vht9i5z0l2k",
        "title": "Candidate management",
        "text": "",
        "type": "backend",
        "order": 1
      },
      {
        "id": "cmusgxrxl00791vhtu7j4m3f8",
        "title": "Authentication",
        "text": "",
        "type": "backend",
        "order": 2
      },
      {
        "id": "cmusgxrxl007a1vht1bavv4o8",
        "title": "Recruitment workflow",
        "text": "",
        "type": "backend",
        "order": 3
      },
      {
        "id": "cmusgxrxl007b1vhtyl7g80qw",
        "title": "Eligibility checking",
        "text": "",
        "type": "backend",
        "order": 4
      },
      {
        "id": "cmusgxrxl007c1vhtxbd9doju",
        "title": "Candidate scoring",
        "text": "",
        "type": "backend",
        "order": 5
      },
      {
        "id": "cmusgxrxl007d1vhtfi3vjfuf",
        "title": "Notification handling",
        "text": "",
        "type": "backend",
        "order": 6
      },
      {
        "id": "cmusgxrxl007e1vhtt87gsvuq",
        "title": "Interview scheduling",
        "text": "",
        "type": "backend",
        "order": 7
      },
      {
        "id": "cmusgxrxl007f1vht67fyev9r",
        "title": "PostgreSQL",
        "text": "",
        "type": "database",
        "order": 8
      },
      {
        "id": "cmusgxrxl007g1vht5ifmf2hi",
        "title": "Schema design",
        "text": "",
        "type": "database",
        "order": 9
      },
      {
        "id": "cmusgxrxl007h1vht8byl0tk8",
        "title": "Relationships",
        "text": "",
        "type": "database",
        "order": 10
      },
      {
        "id": "cmusgxrxl007i1vht6anzxvy3",
        "title": "Data validation",
        "text": "",
        "type": "database",
        "order": 11
      },
      {
        "id": "cmusgxrxl007j1vhth7153yho",
        "title": "Docker",
        "text": "",
        "type": "devops",
        "order": 12
      },
      {
        "id": "cmusgxrxl007k1vhtr53q5dls",
        "title": "VPS deployment",
        "text": "",
        "type": "devops",
        "order": 13
      },
      {
        "id": "cmusgxrxl007l1vhth4rrgvr0",
        "title": "Linux environment",
        "text": "",
        "type": "devops",
        "order": 14
      }
    ],
    "challenges": [
      {
        "id": "cmusgxs7c007m1vht2g3o0s3v",
        "challenge": "Managing multiple recruitment stages and candidate states.",
        "solution": "Implemented structured backend workflows with clear data models and API endpoints.",
        "order": 1
      }
    ],
    "improvements": [
      {
        "id": "rise-imp-1",
        "improvement": "Integrate two-way calendar synchronization so interview slots automatically update across recruiter and candidate schedules.",
        "order": 1
      },
      {
        "id": "rise-imp-2",
        "improvement": "Add structured stage-by-stage pipeline reporting and exportable evaluation summaries for hiring teams.",
        "order": 2
      },
      {
        "id": "rise-imp-3",
        "improvement": "Introduce configurable scoring rubrics per role to support diverse hiring workflows without code changes.",
        "order": 3
      }
    ]
  },
  {
    "id": "cmusgw73p005v1vht7flf55pb",
    "name": "SureSale — Multi-Vendor Marketplace Platform",
    "slug": "suresale-multi-vendor-marketplace-platform",
    "shortDescription": "A multi-vendor marketplace backend supporting vendors, buyers, subscriptions, messaging, notifications, and scalable product management.",
    "fullDescription": "SureSale is a marketplace platform designed with separated roles for vendors, buyers, and administrators.\nThe system provides vendor onboarding, product management, subscription plans, messaging, notifications, and optimized data access using caching strategies.\nThe project demonstrates backend architecture design, role-based systems, database modeling, and real-world application development practices.",
    "purpose": "To provide a structured marketplace platform where multiple sellers can manage products and interact with customers through a unified system.",
    "targetUsers": "- Online marketplace businesses - Vendors - Buyers - Administrators",
    "uniqueCapabilities": null,
    "techStack": [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "REST API",
      "WebSocket",
      "Authentication"
    ],
    "liveLink": "https://suresale.com.bd",
    "githubLink": null,
    "clientGithubLink": null,
    "backendGithubLink": null,
    "demoCredentials": null,
    "authenticationDetails": null,
    "isFeatured": true,
    "isEnabled": true,
    "order": 3,
    "images": [
      {
        "id": "cmusgybol007s1vhtxdgxjqgz",
        "url": "/images/projects/suresale.png",
        "altText": "SureSale — Multi-Vendor Marketplace Platform",
        "fileType": "IMAGE",
        "order": 1
      }
    ],
    "features": [
      {
        "id": "cmusgybyd007t1vht4uu74ve1",
        "title": "Vendor management",
        "text": "",
        "type": "backend",
        "order": 1
      },
      {
        "id": "cmusgybyd007u1vhtjpapv3zw",
        "title": "Product management",
        "text": "",
        "type": "backend",
        "order": 2
      },
      {
        "id": "cmusgybyd007v1vhttasp051w",
        "title": "Role-based access",
        "text": "",
        "type": "backend",
        "order": 3
      },
      {
        "id": "cmusgybyd007w1vhtjjl5xtjn",
        "title": "Subscription handling",
        "text": "",
        "type": "backend",
        "order": 4
      },
      {
        "id": "cmusgybyd007x1vht9bf4r87o",
        "title": "Messaging",
        "text": "",
        "type": "backend",
        "order": 5
      },
      {
        "id": "cmusgybyd007y1vht0lm2ksao",
        "title": "Notification system",
        "text": "",
        "type": "backend",
        "order": 6
      },
      {
        "id": "cmusgybyd007z1vhtmkku1e4b",
        "title": "PostgreSQL",
        "text": "",
        "type": "database",
        "order": 7
      },
      {
        "id": "cmusgybyd00801vhtbjntba2p",
        "title": "Data modeling",
        "text": "",
        "type": "database",
        "order": 8
      },
      {
        "id": "cmusgybye00811vhtlwlw0478",
        "title": "Relationships",
        "text": "",
        "type": "database",
        "order": 9
      },
      {
        "id": "cmusgybye00821vhth2k0lxqq",
        "title": "Query optimization",
        "text": "",
        "type": "database",
        "order": 10
      },
      {
        "id": "cmusgybye00831vhtu9ew2kvn",
        "title": "Docker",
        "text": "",
        "type": "devops",
        "order": 11
      },
      {
        "id": "cmusgybye00841vht3uv4e5ke",
        "title": "Environment configuration",
        "text": "",
        "type": "devops",
        "order": 12
      }
    ],
    "challenges": [
      {
        "id": "cmusgyc8600851vhta8ah3tla",
        "challenge": "Supporting different user roles with separate permissions.",
        "solution": "Implemented role-based access control and modular backend services.",
        "order": 1
      }
    ],
    "improvements": [
      {
        "id": "suresale-imp-1",
        "improvement": "Add dedicated full-text and faceted product search indexing to improve catalog discovery across high-volume vendor listings.",
        "order": 1
      },
      {
        "id": "suresale-imp-2",
        "improvement": "Expand automated vendor payout reconciliation and subscription invoice history exports.",
        "order": 2
      },
      {
        "id": "suresale-imp-3",
        "improvement": "Introduce automated background moderation queues and image optimization pipelines for newly submitted listings.",
        "order": 3
      }
    ]
  }
];
