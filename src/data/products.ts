import { Product, ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'all',
    name: 'All Divisions',
    description: 'Complete index of DRAQELVON released software and upcoming product development tracks.'
  },
  {
    id: 'ai-software',
    name: 'AI & Customer Intelligence',
    description: 'Intelligent software systems engineered to support customer operations and sustainable growth.'
  },
  {
    id: 'automation',
    name: 'Workflow & Automation',
    description: 'Operational systems planned to streamline complex business and technical pipelines.'
  },
  {
    id: 'developer-platforms',
    name: 'Developer & Cloud Platforms',
    description: 'Foundational software tooling and infrastructure platforms reserved for future releases.'
  },
  {
    id: 'connected-hardware',
    name: 'Hardware & Devices',
    description: 'Dedicated physical computing concepts slated for future research and engineering cycles.'
  },
  {
    id: 'research-labs',
    name: 'Exploratory Research',
    description: 'Long-horizon architectural concepts under early investigation.'
  }
];

/**
 * Expandable DRAQELVON Product Registry.
 * Add new released products or update placeholder slots here as DRAQELVON ships new releases.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'acga',
    slug: 'ai-customer-growth-assistant',
    isPlaceholder: false,
    name: 'AI Customer Growth Assistant (ACGA)',
    shortTitle: 'ACGA',
    tagline: 'Intelligent Customer Engagement & Growth Platform',
    categoryId: 'ai-software',
    categoryLabel: 'AI & Customer Intelligence',
    status: 'Released',
    websiteUrl: 'https://ai-customer-growth-assistant.onrender.com',
    pricingNote: 'Available on the live ACGA platform',
    image: 'https://d2ol7oe51mr4n9.cloudfront.net/user_349A4CKwWtlm47gqBIBifXvG9Rv/7f0ad12d-59fc-4779-85bc-ea4ce6ea187e.png',
    gallery: [
      'https://d2ol7oe51mr4n9.cloudfront.net/user_349A4CKwWtlm47gqBIBifXvG9Rv/7f0ad12d-59fc-4779-85bc-ea4ce6ea187e.png',
      '/src/assets/images/product_acga_showcase_1796491233384.jpg',
      '/src/assets/images/hero_draqelvon_acga_1796491234185.jpg'
    ],
    shortDescription:
      'DRAQELVON’s first released product. An AI-powered customer growth assistant built to help businesses manage customer interactions, accelerate engagement, and support scalable growth workflows.',
    overview:
      'The AI Customer Growth Assistant (ACGA) is DRAQELVON’s inaugural live software release. Accessible directly via its dedicated web platform, ACGA brings structured artificial intelligence to customer-facing workflows—helping teams respond thoughtfully, guide prospective customers, and organize growth initiatives from one focused environment.',
    highlights: [
      'DRAQELVON’s first live, publicly accessible software product',
      'Purpose-built AI assistance focused on customer engagement and growth',
      'Direct browser-based access with dedicated product hosting',
      'Designed as the foundation of DRAQELVON’s expanding software ecosystem'
    ],
    specs: [
      { label: 'Product Name', value: 'AI Customer Growth Assistant (ACGA)' },
      { label: 'Release Status', value: 'Released — Live Product' },
      { label: 'Delivery Format', value: 'Web Application' },
      { label: 'Official Product URL', value: 'https://ai-customer-growth-assistant.onrender.com' },
      { label: 'Category', value: 'AI & Customer Intelligence' },
      { label: 'Pricing & Access', value: 'View current plans on live product website' }
    ]
  },

  // ============================================================================
  // EXPANDABLE FUTURE PRODUCT CATALOG SLOTS (NO INVENTED NAMES OR FAKE SPECS)
  // ============================================================================
  {
    id: 'slot-coming-soon-01',
    slug: 'coming-soon-slot-01',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot CS-01',
    name: 'Upcoming Product Slot 01',
    tagline: 'Reserved for DRAQELVON’s next scheduled release',
    categoryId: 'ai-software',
    categoryLabel: 'AI & Customer Intelligence',
    status: 'Coming Soon',
    pricingNote: 'To be announced upon release',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Placeholder reserved for an upcoming DRAQELVON software product. Official name, capabilities, and launch details will be published here once finalized.',
    overview:
      'This catalog slot is reserved for DRAQELVON’s next product announcement. No specifications, pricing, or release claims are published ahead of official confirmation.',
    highlights: [
      'Dedicated product page ready for future launch details',
      'Supports direct product link, feature breakdown, and pricing once released',
      'Launch notifications available via the Coming Soon waitlist'
    ],
    specs: [
      { label: 'Slot Status', value: 'Coming Soon' },
      { label: 'Category Track', value: 'AI & Customer Intelligence' },
      { label: 'Specifications', value: 'Pending official announcement' },
      { label: 'Pricing', value: 'To be announced' }
    ]
  },
  {
    id: 'slot-coming-soon-02',
    slug: 'coming-soon-slot-02',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot CS-02',
    name: 'Upcoming Product Slot 02',
    tagline: 'Reserved for an upcoming automation release',
    categoryId: 'automation',
    categoryLabel: 'Workflow & Automation',
    status: 'Coming Soon',
    pricingNote: 'To be announced upon release',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved catalog position for an upcoming workflow and automation product. Full product documentation and website link will be added at launch.',
    overview:
      'This slot holds space in DRAQELVON’s catalog for a planned workflow automation release. All technical claims remain unannounced until the product is ready.',
    highlights: [
      'Prepared for full product showcase and live URL integration',
      'Expandable specification and availability schema',
      'Early interest notifications supported'
    ],
    specs: [
      { label: 'Slot Status', value: 'Coming Soon' },
      { label: 'Category Track', value: 'Workflow & Automation' },
      { label: 'Specifications', value: 'Pending official announcement' },
      { label: 'Pricing', value: 'To be announced' }
    ]
  },
  {
    id: 'slot-in-development-01',
    slug: 'in-development-slot-01',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot DEV-01',
    name: 'In-Development Product Slot 01',
    tagline: 'Active engineering track — details undisclosed',
    categoryId: 'automation',
    categoryLabel: 'Workflow & Automation',
    status: 'In Development',
    pricingNote: 'Not yet released',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'An active internal development slot within DRAQELVON’s product pipeline. Features, naming, and release availability have not yet been published.',
    overview:
      'DRAQELVON continuously engineers new capabilities beyond its initial release. This slot marks an active development track that will transition to a named product page when ready for public preview.',
    highlights: [
      'Currently in active development',
      'No unverified features or timelines published',
      'Ready to expand into a complete product entry'
    ],
    specs: [
      { label: 'Slot Status', value: 'In Development' },
      { label: 'Category Track', value: 'Workflow & Automation' },
      { label: 'Availability', value: 'Not yet available' },
      { label: 'Documentation', value: 'In progress' }
    ]
  },
  {
    id: 'slot-in-development-02',
    slug: 'in-development-slot-02',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot DEV-02',
    name: 'In-Development Product Slot 02',
    tagline: 'Platform engineering track — details undisclosed',
    categoryId: 'developer-platforms',
    categoryLabel: 'Developer & Cloud Platforms',
    status: 'In Development',
    pricingNote: 'Not yet released',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved for a developer-oriented platform currently in development. Official specifications and access links will be populated upon release.',
    overview:
      'Placeholder product record for DRAQELVON’s Developer & Cloud Platforms division. Designed to expand seamlessly when official details are provided.',
    highlights: [
      'Currently in active development',
      'Structured for dedicated documentation and platform link',
      'Clean separation from released products'
    ],
    specs: [
      { label: 'Slot Status', value: 'In Development' },
      { label: 'Category Track', value: 'Developer & Cloud Platforms' },
      { label: 'Availability', value: 'Not yet available' },
      { label: 'Documentation', value: 'In progress' }
    ]
  },
  {
    id: 'slot-in-development-03',
    slug: 'in-development-slot-03',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot DEV-03',
    name: 'In-Development Product Slot 03',
    tagline: 'Companion intelligence track — details undisclosed',
    categoryId: 'ai-software',
    categoryLabel: 'AI & Customer Intelligence',
    status: 'In Development',
    pricingNote: 'Not yet released',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved slot for future AI software tools complementing ACGA. Details will only be displayed once ready for announcement.',
    overview:
      'An open engineering track expanding DRAQELVON’s AI software suite alongside the AI Customer Growth Assistant.',
    highlights: [
      'Currently in active development',
      'Expandable product architecture',
      'Official details pending confirmation'
    ],
    specs: [
      { label: 'Slot Status', value: 'In Development' },
      { label: 'Category Track', value: 'AI & Customer Intelligence' },
      { label: 'Availability', value: 'Not yet available' },
      { label: 'Documentation', value: 'In progress' }
    ]
  },
  {
    id: 'slot-future-project-01',
    slug: 'future-project-slot-01',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot FP-01',
    name: 'Future Project Slot 01',
    tagline: 'Long-horizon concept reserved for future exploration',
    categoryId: 'connected-hardware',
    categoryLabel: 'Hardware & Devices',
    status: 'Future Projects',
    pricingNote: 'Exploratory phase',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved slot for future DRAQELVON hardware and device concepts. No physical device has been released or announced in this category yet.',
    overview:
      'As DRAQELVON expands over time, this category slot provides structured space for future hardware and connected device initiatives.',
    highlights: [
      'Exploratory future project placeholder',
      'No unsubstantiated hardware claims made',
      'Ready for future product page activation'
    ],
    specs: [
      { label: 'Slot Status', value: 'Future Projects' },
      { label: 'Category Track', value: 'Hardware & Devices' },
      { label: 'Stage', value: 'Exploratory Concept' },
      { label: 'Release Window', value: 'Unannounced' }
    ]
  },
  {
    id: 'slot-future-project-02',
    slug: 'future-project-slot-02',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot FP-02',
    name: 'Future Project Slot 02',
    tagline: 'Long-horizon research slot — awaiting product definition',
    categoryId: 'research-labs',
    categoryLabel: 'Exploratory Research',
    status: 'Future Projects',
    pricingNote: 'Exploratory phase',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved slot for future DRAQELVON exploratory research projects. Will be populated when official project details are established.',
    overview:
      'A dedicated placeholder in the DRAQELVON catalog representing upcoming areas of technical inquiry and long-term product planning.',
    highlights: [
      'Exploratory future project placeholder',
      'Transparently labeled as unannounced',
      'Expandable as DRAQELVON grows'
    ],
    specs: [
      { label: 'Slot Status', value: 'Future Projects' },
      { label: 'Category Track', value: 'Exploratory Research' },
      { label: 'Stage', value: 'Exploratory Concept' },
      { label: 'Release Window', value: 'Unannounced' }
    ]
  },
  {
    id: 'slot-future-project-03',
    slug: 'future-project-slot-03',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot FP-03',
    name: 'Future Project Slot 03',
    tagline: 'Reserved developer ecosystem concept',
    categoryId: 'developer-platforms',
    categoryLabel: 'Developer & Cloud Platforms',
    status: 'Future Projects',
    pricingNote: 'Exploratory phase',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Future project slot reserved for upcoming developer infrastructure and tooling concepts.',
    overview:
      'Placeholder entry prepared for future additions to DRAQELVON’s developer ecosystem.',
    highlights: [
      'Exploratory future project placeholder',
      'Ready for future product page, URL, and specs'
    ],
    specs: [
      { label: 'Slot Status', value: 'Future Projects' },
      { label: 'Category Track', value: 'Developer & Cloud Platforms' },
      { label: 'Stage', value: 'Exploratory Concept' },
      { label: 'Release Window', value: 'Unannounced' }
    ]
  },
  {
    id: 'slot-future-project-04',
    slug: 'future-project-slot-04',
    isPlaceholder: true,
    placeholderSlotCode: 'Slot FP-04',
    name: 'Future Project Slot 04',
    tagline: 'Reserved autonomous workflow concept',
    categoryId: 'research-labs',
    categoryLabel: 'Exploratory Research',
    status: 'Future Projects',
    pricingNote: 'Exploratory phase',
    image: '/src/assets/images/future_slot_concept_1796491234662.jpg',
    gallery: ['/src/assets/images/future_slot_concept_1796491234662.jpg'],
    shortDescription:
      'Reserved slot for future research initiatives. Official product details will replace this placeholder when ready.',
    overview:
      'Open catalog slot demonstrating DRAQELVON’s scalable multi-product architecture without inventing unreleased features.',
    highlights: [
      'Exploratory future project placeholder',
      'Ready for future product page, URL, and specs'
    ],
    specs: [
      { label: 'Slot Status', value: 'Future Projects' },
      { label: 'Category Track', value: 'Exploratory Research' },
      { label: 'Stage', value: 'Exploratory Concept' },
      { label: 'Release Window', value: 'Unannounced' }
    ]
  }
];
