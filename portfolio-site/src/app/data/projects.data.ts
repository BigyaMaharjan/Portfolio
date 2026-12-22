import type { Project } from './portfolio.models';

export const projects: readonly Project[] = [
  {
    slug: 'ncell-modular',
    name: 'Ncell Modular',
    category: 'Telecom · Recharge workflows',
    oneLiner:
      'Automated scheduled and low-balance recharges through background jobs, webhooks, and Kafka messages.',
    context:
      'A telecom recharge system with scheduled top-ups and a threshold-based recharge workflow.',
    problem:
      'Users needed balances topped up on selected dates and recharge work triggered when a balance fell below a configured limit.',
    role: 'Developer',
    architecture:
      'Hangfire schedules top-ups and triggers webhooks for dated recharges. A threshold-based job publishes a Kafka message when a balance drops below its configured limit.',
    decisions: [],
    execution:
      'Implemented Hangfire scheduling and webhook triggers for dated top-ups, plus a threshold-based process that publishes messages to Kafka.',
    stack: ['C#', '.NET', 'Hangfire', 'Kafka'],
    outcomes: [],
    relatedProjects: [],
    storeLinks: [
      {
        platform: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.mventus.ncell.activity&hl=en',
      },
      { platform: 'App Store', url: 'https://apps.apple.com/np/app/ncell/id922410448' },
    ],
    featured: true,
  },
  {
    slug: 'gibl-banking-intranet',
    name: 'Banking Intranet System (GIBL)',
    category: 'Banking · Enterprise application',
    oneLiner:
      'Improved query performance, background-job stability, and internal email handling in a banking intranet system.',
    context: 'A banking intranet system supporting internal application workflows.',
    problem:
      'Complex SQL queries were slow, frequently accessed data and third-party tokens needed caching, and Hangfire jobs were timing out and crashing.',
    role: 'Developer',
    architecture:
      'Work covered SQL query optimization, caching of frequently accessed data and generated third-party tokens, a database schema for resilient error-message logging, custom internal mail capture, and Hangfire job scheduling.',
    decisions: [
      {
        title: 'Internal mail capture',
        choice:
          'Designed a custom mail-capturing solution to intercept email internally instead of relying on Microsoft Graph.',
        tradeoff:
          'It avoids depending on Microsoft Graph, but the capture code has to be maintained in-house.',
      },
    ],
    execution:
      'Optimized SQL queries, added caching, designed an error logging schema, stabilized Hangfire jobs and cron schedules, and wrote unit and integration tests for high-risk services.',
    stack: ['C#', '.NET', 'SQL', 'Hangfire'],
    outcomes: [],
    relatedProjects: [],
    storeLinks: [
      {
        platform: 'Google Play',
        url: 'https://play.google.com/store/search?q=global+chautari&c=apps&hl=en',
      },
      { platform: 'App Store', url: 'https://apps.apple.com/np/app/global-chautari/id6777895784' },
    ],
    featured: true,
  },
  {
    slug: 'access-control-management',
    name: 'Access Control Management System',
    category: 'Enterprise application · Workflow automation',
    oneLiner:
      'Defined operations and applications, then created workflow instances and application tasks from the selected operation.',
    context:
      'An access-control system for defining operations and the applications associated with them.',
    problem:
      'The system needed to create and execute operation workflows and application task instances based on the selected application and operation.',
    role: 'Developer',
    architecture:
      'Workflow Core models the operation-level workflow and the application task instances created for an operation.',
    decisions: [],
    execution:
      'Designed operation/application definitions and implemented logic to dynamically create and execute workflow instances and application task instances.',
    stack: ['C#', '.NET', 'Workflow Core'],
    outcomes: [],
    relatedProjects: [],
    featured: true,
  },
  {
    slug: 'file-folder-storage-system',
    name: 'File/Folder Storage System',
    category: 'File storage · Microservices',
    oneLiner:
      'A .NET microservices system with 15+ modular services and encrypted storage for user files.',
    context:
      'A file and folder storage system built from modular .NET services, including Payment, Customer Management, and Subscription.',
    problem:
      'Users needed to store and manage files securely, on a system flexible enough to support many separate services.',
    role: 'Developer',
    architecture:
      'A microservices system integrates 15+ modular services, including Payment, Customer Management, and Subscription, alongside file storage protected with industry-standard encryption.',
    decisions: [],
    execution:
      'Designed and implemented the microservices system and built the secure file storage that lets users manage their files.',
    stack: ['C#', '.NET', 'Microservices'],
    outcomes: [],
    relatedProjects: [],
    featured: true,
  },
  {
    slug: 'medical-inventory-system',
    name: 'Medical Inventory System',
    category: 'Healthcare · Application security',
    oneLiner:
      'Addressed VAPT-identified vulnerabilities with rate limiting, concurrent-login restrictions, and Google reCAPTCHA.',
    context:
      'A medical inventory application with security findings identified through VAPT assessment.',
    problem:
      'The application needed security mechanisms to address vulnerabilities identified during VAPT assessments.',
    role: 'Developer',
    architecture:
      'Implemented request rate limiting, concurrent-login restrictions, and Google reCAPTCHA integration, alongside Angular interface components for daily-user workflows.',
    decisions: [],
    execution:
      'Implemented the security controls and designed Angular interface components to support daily-user workflows.',
    stack: ['C#', '.NET', 'Angular', 'Google reCAPTCHA'],
    outcomes: [],
    relatedProjects: [],
    featured: true,
  },
  {
    slug: 'property-tour-system',
    name: 'Property Tour System',
    category: 'SaaS · Microservices',
    oneLiner:
      'A microservices-based application where users upload property photos and videos and create virtual tours.',
    context: 'A platform for property owners to share media and create virtual property tours.',
    problem: 'Users needed to upload property images and videos and present them as virtual tours.',
    role: 'Developer',
    architecture:
      'A microservices-based application handles property photo and video uploads and the creation of virtual tours from them.',
    decisions: [],
    execution:
      'Developed the microservices-based application supporting property media uploads and virtual tour creation.',
    stack: ['C#', '.NET', 'Microservices', 'Image/video uploads'],
    outcomes: [],
    relatedProjects: [],
    featured: true,
  },
];
