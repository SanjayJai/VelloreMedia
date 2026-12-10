import type { ServiceSlug } from '@/data/seo/keyword-registry';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceCatalogItem {
  slug: ServiceSlug;
  order: number;
  category: 'Web & Software' | 'Marketing & SEO' | 'Social, Video & Paid Ads';
  title: string;
  shortTitle: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  summary: string;
  image: string;
  tags: string[];
  startingPriceLabel: string;
  priceStatus: 'pending_approval' | 'confirmed';
  velloreLandingSlug: string;
  deliverables: string[];
  stackOrChannels: string[];
  idealFor: string[];
  faqs: ServiceFaqItem[];
}

export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    slug: 'website-development',
    order: 1,
    category: 'Web & Software',
    title: 'Website Development',
    shortTitle: 'Website Development',
    icon: 'ns-shape-20',
    seoTitle: 'Website Development Services in Vellore, Tamil Nadu & India | VelloreMedia',
    seoDescription:
      'Fast, mobile-first business websites, e-commerce stores, and custom Next.js, WordPress, and Laravel websites built by VelloreMedia in Vellore for Tamil Nadu & India.',
    primaryKeyword: 'Web Development Company in Vellore',
    secondaryKeywords: [
      'Website Development Services',
      'Web Design Company in Vellore',
      'Custom Website Development',
      'Ecommerce Website Development',
      'Next.js Website Development',
      'WordPress Website Development',
      'Laravel Website Development',
      'Affordable Website Development',
    ],
    summary:
      'Conversion-focused, mobile-responsive websites engineered for speed, Core Web Vitals, and search engine visibility across Vellore, Tamil Nadu, and India.',
    image: '/images/velloremedia/service-web-software.jpg',
    tags: ['Next.js', 'WordPress', 'Laravel', 'E-Commerce', 'Core Web Vitals', 'Mobile-First'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/web-development-company-in-vellore',
    deliverables: [
      'Mobile-first responsive UI aligned with your brand',
      'Clean semantic HTML, technical SEO metadata, and XML sitemap setup',
      'WhatsApp, enquiry form, and Google Maps/contact integration',
      'Core Web Vitals and image optimization for fast Indian mobile networks',
      'SSL setup, deployment handover, and training',
    ],
    stackOrChannels: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress', 'Laravel'],
    idealFor: [
      'First-time small businesses going online in Vellore',
      'Clinics, colleges, retail stores, and service providers',
      'Growing brands upgrading outdated or slow websites',
    ],
    faqs: [
      {
        question: 'What types of websites does VelloreMedia build?',
        answer:
          'We build business showcase websites, multi-page service websites, e-commerce stores, booking portals, and custom Next.js, WordPress, or Laravel web platforms tailored to your goals.',
      },
      {
        question: 'Are your websites mobile-friendly and SEO-ready?',
        answer:
          'Yes. Every website is built mobile-first with clean heading hierarchy, fast loading assets, canonical tags, and structured metadata so search engines can crawl and index it cleanly.',
      },
      {
        question: 'How is website development pricing structured?',
        answer:
          'We offer transparent starter packages for small businesses alongside custom quotes for advanced requirements. Reach out via our Contact page for a detailed scope breakdown.',
      },
    ],
  },
  {
    slug: 'custom-software-development',
    order: 2,
    category: 'Web & Software',
    title: 'Software Development',
    shortTitle: 'Software Development',
    icon: 'ns-shape-22',
    seoTitle: 'Software Development Company in Vellore, Tamil Nadu & India | VelloreMedia',
    seoDescription:
      'Leading software development company in Vellore & Tamil Nadu building business software, internal CRMs, billing portals, inventory dashboards, and workflow automation.',
    primaryKeyword: 'Software Development Company in Vellore',
    secondaryKeywords: [
      'Software Development Company in Tamil Nadu',
      'Business Software Development Services',
      'Web Application Development',
      'CRM & ERP Software Development',
      'Software Developers in Vellore',
    ],
    summary:
      'Purpose-built web applications, internal dashboards, CRMs, and workflow automation systems designed around how your business actually operates.',
    image: '/images/velloremedia/work-crm-software.svg',
    tags: ['Custom CRM', 'ERP & Billing', 'SaaS Portals', 'PostgreSQL', 'Automation', 'REST APIs'],
    startingPriceLabel: 'Custom Quote — [Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/software-development-company-in-vellore',
    deliverables: [
      'Requirement discovery and system architecture blueprint',
      'Role-based dashboards, admin portals, and reporting modules',
      'Secure REST/API integrations and database modeling',
      'Automated testing, deployment, and post-launch maintenance options',
    ],
    stackOrChannels: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Laravel', 'REST APIs'],
    idealFor: [
      'SMEs replacing manual spreadsheets and paper registers',
      'Multi-branch retailers, clinics, and educational institutions',
      'Startups building a focused Minimum Viable Product (MVP)',
    ],
    faqs: [
      {
        question: 'When should a business choose custom software over off-the-shelf tools?',
        answer:
          'Custom software makes sense when off-the-shelf subscriptions force manual workarounds, charge high per-user fees across branches, or fail to connect your billing, inventory, and customer workflows.',
      },
      {
        question: 'Do you build in phases for small businesses?',
        answer:
          'Yes. We break projects into clear milestones—starting with the core workflow MVP so you can validate usability early and keep initial costs predictable.',
      },
      {
        question: 'Do we get source code ownership and post-launch support?',
        answer:
          'Yes. Upon milestone completion and handover, your organization retains repository access, database ownership, and optional ongoing maintenance plans.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    order: 3,
    category: 'Web & Software',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    icon: 'ns-shape-24',
    seoTitle: 'Mobile App Development Company in Vellore & Tamil Nadu | VelloreMedia',
    seoDescription:
      'Android, iOS, and cross-platform mobile applications engineered by VelloreMedia for customer engagement, bookings, delivery, and business operations.',
    primaryKeyword: 'Mobile App Development Company in Vellore',
    secondaryKeywords: [
      'Mobile App Development Services',
      'Android App Development in Vellore',
      'iOS App Development',
      'Mobile App Developers in Tamil Nadu',
      'Affordable App Development',
    ],
    summary:
      'Intuitive Android and iOS mobile apps connected cleanly to your backend, notifications, and customer workflows.',
    image: '/images/velloremedia/service-mobile-app.svg',
    tags: ['Android App', 'iOS App', 'React Native', 'Flutter', 'Booking Apps', 'Push Alerts'],
    startingPriceLabel: 'Custom Quote — [Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/mobile-app-development-company-in-vellore',
    deliverables: [
      'UX wireframes and mobile-native interface design',
      'Cross-platform Android & iOS application engineering',
      'Secure authentication, push notifications, and backend APIs',
      'Google Play Store & Apple App Store release preparation',
    ],
    stackOrChannels: ['React Native', 'Flutter', 'Android', 'iOS', 'REST & GraphQL APIs'],
    idealFor: [
      'Service marketplaces, booking platforms, and local delivery brands',
      'Businesses needing field-staff or customer companion apps',
      'Startups launching mobile-first digital products',
    ],
    faqs: [
      {
        question: 'Do you build for both Android and iOS?',
        answer:
          'Yes. Using modern cross-platform architectures alongside native platform integrations, we deliver apps that run smoothly on both Android and iOS without maintaining two disconnected codebases.',
      },
      {
        question: 'Can my mobile app connect to an existing website or admin panel?',
        answer:
          'Yes. We design shared API backends so your website, admin dashboard, and mobile app synchronize orders, bookings, and customer data in real time.',
      },
      {
        question: 'Do you assist with Google Play Store and Apple App Store publishing?',
        answer:
          'Yes. We prepare store screenshots, metadata, privacy disclosures, and signed release builds so your mobile app passes Play Store and App Store guidelines cleanly.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    order: 4,
    category: 'Marketing & SEO',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    icon: 'ns-shape-18',
    seoTitle: 'Digital Marketing Agency in Vellore, Tamil Nadu & India | VelloreMedia',
    seoDescription:
      'Full-funnel digital marketing services combining SEO, Meta Ads, Google Ads, and creative content to generate qualified leads and steady brand growth.',
    primaryKeyword: 'Digital Marketing Agency in Vellore',
    secondaryKeywords: [
      'Digital Marketing Services',
      'Digital Marketing Company in Tamil Nadu',
      'Lead Generation Services',
      'Performance Marketing Agency',
      'Affordable Digital Marketing',
    ],
    summary:
      'Coordinated search, social, content, and paid acquisition strategies designed to bring measurable enquiries and long-term visibility.',
    image: '/images/velloremedia/service-seo-growth.svg',
    tags: ['Local SEO', 'Lead Funnels', 'Google Ads', 'Meta Ads', 'Reels Growth', 'Analytics'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/digital-marketing-agency-in-vellore',
    deliverables: [
      'Channel audit and full-funnel growth roadmap',
      'Landing page conversion alignment',
      'Coordinated SEO, social media, and paid campaign execution',
      'Transparent monthly lead and traffic reporting',
    ],
    stackOrChannels: ['Google Search', 'Google Ads', 'Meta Ads', 'Instagram', 'Analytics & Search Console'],
    idealFor: [
      'Local businesses expanding customer reach across Vellore and Tamil Nadu',
      'Clinics, academies, retail showrooms, and B2B services',
      'Companies wanting one team for both website optimization and campaigns',
    ],
    faqs: [
      {
        question: 'How is digital marketing structured for small businesses?',
        answer:
          'We start by prioritizing the channels where your buyers already search or browse—typically combining a fast landing page, local SEO, and focused Meta or Google Ads instead of spreading a small budget too thin.',
      },
      {
        question: 'Do you guarantee overnight results or #1 rankings?',
        answer:
          'No ethical agency can promise fixed search rankings or overnight virality. We focus on transparent execution, accurate tracking, and continuous campaign optimization based on real performance data.',
      },
      {
        question: 'Can small businesses in Vellore start with a Weekly Growth Deal?',
        answer:
          'Yes. Small businesses can choose our affordable weekly offer packages on our Weekly Growth Deals page to launch foundational SEO, social content, or starter ad funnels cleanly.',
      },
    ],
  },
  {
    slug: 'seo-services',
    order: 5,
    category: 'Marketing & SEO',
    title: 'SEO & Local SEO',
    shortTitle: 'SEO & Local SEO',
    icon: 'ns-shape-16',
    seoTitle: 'SEO Company in Vellore | Local & Technical SEO Services — VelloreMedia',
    seoDescription:
      'Organic search engine optimization, Google Business Profile optimization, technical SEO, and district-level Tamil Nadu SEO by VelloreMedia.',
    primaryKeyword: 'SEO Company in Vellore',
    secondaryKeywords: [
      'SEO Services in Vellore',
      'Local SEO Services',
      'Google Business Profile Optimization',
      'SEO Agency in Tamil Nadu',
      'Technical SEO Services',
    ],
    summary:
      'Sustainable search optimization—combining technical site health, local Google Business Profile visibility, and intent-mapped content.',
    image: '/images/velloremedia/service-seo-growth.svg',
    tags: ['Google Search', 'Local Maps SEO', 'Technical SEO', 'Schema.org', 'Core Web Vitals'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/seo-company-in-vellore',
    deliverables: [
      'Technical SEO audit, Core Web Vitals, and indexation cleanup',
      'Service + location keyword research and intent mapping',
      'On-page optimization, internal linking, and Schema.org JSON-LD markup',
      'Google Business Profile optimization for local map visibility',
    ],
    stackOrChannels: ['Google Search Console', 'Google Business Profile', 'Technical SEO', 'Schema.org', 'Local Citations'],
    idealFor: [
      'Vellore clinics, restaurants, colleges, and local service businesses',
      'Tamil Nadu B2B & e-commerce brands targeting regional search demand',
      'Businesses tired of paying solely for ads for every single lead',
    ],
    faqs: [
      {
        question: 'How long does organic SEO typically take to show progress?',
        answer:
          'Technical fixes and Google Business Profile improvements can improve local visibility within weeks, while competitive organic keyword rankings typically compound over 3 to 6 months of consistent work.',
      },
      {
        question: 'What is included in Local SEO for Vellore businesses?',
        answer:
          'Local SEO covers Google Business Profile optimization, consistent NAP details, service-area landing pages, LocalBusiness schema markup, and location-relevant content.',
      },
      {
        question: 'How do you structure Tamil Nadu district and city SEO without duplicate content?',
        answer:
          'Each service-city page is built with location-specific industrial context, neighborhood coverage, relevant FAQs, structured JSON-LD schema, and clean canonical tags.',
      },
    ],
  },
  {
    slug: 'social-media-marketing',
    order: 6,
    category: 'Social, Video & Paid Ads',
    title: 'Social Media Marketing',
    shortTitle: 'Social Media Marketing',
    icon: 'ns-shape-14',
    seoTitle: 'Social Media Marketing Agency in Vellore & Tamil Nadu | VelloreMedia',
    seoDescription:
      'Consistent Instagram, Facebook, YouTube, and LinkedIn marketing strategies built to grow brand recall and local customer engagement.',
    primaryKeyword: 'Social Media Marketing Agency in Vellore',
    secondaryKeywords: [
      'Social Media Marketing Services',
      'Instagram Marketing Agency',
      'Social Media Management in Tamil Nadu',
      'Affordable Social Media Marketing',
    ],
    summary:
      'Structured monthly content calendars, brand storytelling, community engagement, and campaign alignment across Instagram, Facebook, and LinkedIn.',
    image: '/images/velloremedia/service-reels-ads.svg',
    tags: ['Instagram Growth', 'Facebook', 'LinkedIn', 'Monthly Calendars', 'Carousels', 'Stories'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/social-media-marketing-agency-in-vellore',
    deliverables: [
      'Monthly content calendar aligned with seasonal offers and launches',
      'Consistent feed posts, carousels, stories, and Reels scheduling',
      'Brand voice, caption copywriting, and hashtag/topic structuring',
      'Monthly reach, engagement, and enquiry insights',
    ],
    stackOrChannels: ['Instagram', 'Facebook', 'LinkedIn', 'YouTube Shorts'],
    idealFor: [
      'Retail brands, boutiques, cafes, gyms, and clinics in Vellore',
      'Regional Tamil Nadu consumer brands building trust before purchase',
    ],
    faqs: [
      {
        question: 'Do you handle both content creation and posting?',
        answer:
          'Yes. Our social media retainers pair creative design and Reels editing with structured scheduling, captions, and performance reviews.',
      },
      {
        question: 'Do you create content in both Tamil and English?',
        answer:
          'Yes. Depending on your audience across Vellore and Tamil Nadu, we script and design captions, Reels hooks, and carousels in clear English, Tamil, or bilingual mixes.',
      },
      {
        question: 'Can we start with a smaller monthly social starter pack?',
        answer:
          'Yes. First-time small businesses can select our Weekly Growth Deals starter social tier before scaling to higher-volume monthly calendars.',
      },
    ],
  },
  {
    slug: 'instagram-video-editing',
    order: 7,
    category: 'Social, Video & Paid Ads',
    title: 'Instagram Reels & Video Editing',
    shortTitle: 'Reels & Video Editing',
    icon: 'ns-shape-12',
    seoTitle: 'Instagram Reels Editing & Video Editing Services in Vellore | VelloreMedia',
    seoDescription:
      'High-retention Instagram Reels, YouTube Shorts, promotional brand edits, captions, and motion graphics edited by VelloreMedia.',
    primaryKeyword: 'Instagram Reels Editing in Vellore',
    secondaryKeywords: [
      'Instagram Reels Editing Services',
      'Short-Form Video Editing',
      'Reels Video Editors in Tamil Nadu',
      'Promotional Video Editing',
    ],
    summary:
      'Hook-driven short-form video editing with crisp pacing, Tamil/English captions, sound design, and clean motion graphics built for retention.',
    image: '/images/velloremedia/service-reels-ads.svg',
    tags: ['Instagram Reels', 'YouTube Shorts', 'Tamil Subtitles', 'Hook Editing', 'Motion Graphics'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/instagram-reels-editing-in-vellore',
    deliverables: [
      'Vertical 9:16 Reels and YouTube Shorts editing from raw clips',
      'Dynamic subtitles/captions in English or Tamil',
      'Color balance, audio cleanup, music sync, and subtle motion callouts',
      'Hook variations for organic reach and Meta ad creatives',
    ],
    stackOrChannels: ['Instagram Reels', 'YouTube Shorts', 'Meta Ad Creatives', 'Motion Graphics'],
    idealFor: [
      'Creators, educators, coaches, doctors, and local business owners',
      'Brands running video-first Meta Ads who need fresh creative hooks weekly',
    ],
    faqs: [
      {
        question: 'Can I send raw mobile-shot footage from anywhere in Tamil Nadu or India?',
        answer:
          'Yes. Clients share raw clips via cloud folders along with brief talking points, and we deliver export-ready vertical Reels optimized for Instagram and YouTube Shorts.',
      },
      {
        question: 'What is included in each Instagram Reels edit?',
        answer:
          'Every edit covers 3-second retention hook framing, punchy cuts, color balancing, audio cleanup, dynamic English/Tamil captions, and export-ready 9:16 vertical files.',
      },
      {
        question: 'Do you edit ad-ready hook variations for Meta Ads?',
        answer:
          'Yes. We can produce alternate opening 3-second hooks and CTA overlays so you can A/B test ad creatives cleanly on Instagram and Facebook.',
      },
    ],
  },
  {
    slug: 'google-ads-management',
    order: 8,
    category: 'Social, Video & Paid Ads',
    title: 'Google Ads Management',
    shortTitle: 'Google Ads',
    icon: 'ns-shape-10',
    seoTitle: 'Google Ads Management Agency in Vellore & Tamil Nadu | VelloreMedia',
    seoDescription:
      'Intent-targeted Google Search, Call, Local, and YouTube ad campaigns managed by VelloreMedia to capture active customer demand.',
    primaryKeyword: 'Google Ads Management in Vellore',
    secondaryKeywords: [
      'Google Ads Agency in Vellore',
      'PPC Management Services',
      'Google Search Ads Campaign Management',
      'Google Ads Specialist in Tamil Nadu',
    ],
    summary:
      'Focused Search, Local, and YouTube campaigns engineered around high-intent keywords, negative keyword hygiene, and conversion tracking.',
    image: '/images/velloremedia/work-reels-ads.svg',
    tags: ['Google Search Ads', 'Call Ads', 'YouTube Ads', 'Conversion Tracking', 'Negative Keywords'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/google-ads-management-in-vellore',
    deliverables: [
      'Keyword intent research and negative keyword filtering to cut wasted spend',
      'Search, Call-only, and Performance campaign setup with geo-targeting',
      'Conversion tracking for calls, WhatsApp clicks, and enquiry forms',
      'Landing page message alignment and ongoing bid optimization',
    ],
    stackOrChannels: ['Google Search Ads', 'YouTube Ads', 'Google Tag & Conversion Tracking'],
    idealFor: [
      'Clinics, home services, coaching institutes, and B2B suppliers',
      'Businesses wanting immediate visibility while organic SEO builds up',
    ],
    faqs: [
      {
        question: 'Do we pay ad spend directly to Google?',
        answer:
          'Yes. Your ad account and billing stay directly in your control, while VelloreMedia charges a transparent management fee for strategy, setup, and ongoing optimization.',
      },
      {
        question: 'How do you prevent wasted ad clicks on irrelevant searches?',
        answer:
          'We build tight phrase/exact keyword ad groups, exclude irrelevant searches proactively with negative keyword lists, and restrict geo-targeting strictly to your serviceable districts.',
      },
      {
        question: 'Do you set up call, WhatsApp, and form conversion tracking?',
        answer:
          'Yes. We verify Google Tag conversion events before launching campaigns so every call click, WhatsApp click, and form enquiry is measured.',
      },
    ],
  },
  {
    slug: 'meta-ads-management',
    order: 9,
    category: 'Social, Video & Paid Ads',
    title: 'Meta Ads Management',
    shortTitle: 'Meta Ads',
    icon: 'ns-shape-8',
    seoTitle: 'Meta Ads Management (Facebook & Instagram Ads) in Vellore | VelloreMedia',
    seoDescription:
      'Targeted Facebook and Instagram ad campaigns, lead forms, WhatsApp ads, and retargeting funnels managed by VelloreMedia.',
    primaryKeyword: 'Meta Ads Management in Vellore',
    secondaryKeywords: [
      'Meta Ads Agency in Vellore',
      'Facebook Ads Agency',
      'Instagram Ads Management',
      'Lead Ads & Retargeting Services',
    ],
    summary:
      'Creative-led Facebook and Instagram campaigns built with clear geo-radius targeting, lead forms, WhatsApp click-to-chat, and retargeting.',
    image: '/images/velloremedia/work-reels-ads.svg',
    tags: ['Instagram Ads', 'Facebook Ads', 'WhatsApp Ads', 'Lead Forms', 'Retargeting'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/meta-ads-management-in-vellore',
    deliverables: [
      'Audience & geo-radius setup across Vellore, Tamil Nadu, or pan-India',
      'Ad copywriting and creative testing across static, carousel, and Reels',
      'Meta Pixel / Conversions API alignment and lead-form optimization',
      'Regular creative refreshes to prevent ad fatigue',
    ],
    stackOrChannels: ['Instagram Ads', 'Facebook Ads', 'WhatsApp Lead Ads', 'Meta Pixel'],
    idealFor: [
      'Local showrooms, salons, clinics, real estate, and e-commerce brands',
      'Event promotions and regional awareness + lead generation',
    ],
    faqs: [
      {
        question: 'Can you target only customers within Vellore or specific Tamil Nadu cities?',
        answer:
          'Yes. Meta Ads support precise pin-drop radius targeting around Vellore localities as well as multi-district campaigns across Tamil Nadu.',
      },
      {
        question: 'Should we run Meta Instant Lead Forms or Click-to-WhatsApp Ads?',
        answer:
          'Both work well depending on your follow-up speed—Click-to-WhatsApp is ideal for local retail and clinics, while Lead Forms with qualifying questions fit education, real estate, and B2B.',
      },
      {
        question: 'Do you set up Meta Pixel and Conversions API tracking?',
        answer:
          'Yes. Whenever you run campaigns to a website or landing page, we align Pixel events cleanly so optimization signals stay accurate.',
      },
    ],
  },
  {
    slug: 'social-media-content-creation',
    order: 10,
    category: 'Social, Video & Paid Ads',
    title: 'Social Media Content Creation',
    shortTitle: 'Content Creation',
    icon: 'ns-shape-6',
    seoTitle: 'Social Media Content Creation Services in Vellore | VelloreMedia',
    seoDescription:
      'Scroll-stopping graphics, carousels, Reels scripts, and brand visuals designed by VelloreMedia for consistent social presence.',
    primaryKeyword: 'Social Media Content Creation in Vellore',
    secondaryKeywords: [
      'Content Creation Agency',
      'Brand Post & Carousel Design',
      'Reels Scripting & Content Planning',
    ],
    summary:
      'Cohesive visual templates, educational carousels, offer creatives, and Reels scripting tailored to your brand identity and local audience.',
    image: '/images/velloremedia/hero-agency.jpg',
    tags: ['Carousel Design', 'Brand Templates', 'Reels Scripts', 'Festival Creatives', 'Ad Visuals'],
    startingPriceLabel: 'Starting from ₹[TBD — Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/services/social-media-content-creation',
    deliverables: [
      'Brand-consistent visual design system for social feeds & stories',
      'Educational carousels, product highlights, and festival/offer creatives',
      'Reels concepts, hooks, and talking-point scripts',
      'Copywriting tailored to regional Tamil Nadu & Indian audiences',
    ],
    stackOrChannels: ['Instagram', 'Facebook', 'LinkedIn', 'Brand Visual Systems'],
    idealFor: [
      'Businesses with in-house posting that need reliable creative production',
      'Growing brands building a clean, recognizable visual feed',
    ],
    faqs: [
      {
        question: 'Can content creation be bundled with Reels editing and Meta Ads?',
        answer:
          'Yes. Many clients combine content creation, Instagram Reels editing, and Meta Ads management so organic posts and paid creatives reinforce each other.',
      },
      {
        question: 'Do we receive editable brand layouts or ready-to-post PNG/MP4 creatives?',
        answer:
          'We deliver crisp ready-to-publish creatives sized for Instagram Feed, Stories, LinkedIn, and Google Display, tailored consistently to your brand colors and typography.',
      },
      {
        question: 'Can you plan regional Tamil Nadu seasonal and festival campaigns?',
        answer:
          'Yes. Our content calendars factor in regional retail seasons, local events, and weekly offer promotions relevant to Tamil Nadu audiences.',
      },
    ],
  },
  {
    slug: 'digital-consulting',
    order: 11,
    category: 'Marketing & SEO',
    title: 'Business Growth & Digital Consulting',
    shortTitle: 'Growth Consulting',
    icon: 'ns-shape-4',
    seoTitle: 'Business Growth & Digital Consulting in Vellore & Tamil Nadu | VelloreMedia',
    seoDescription:
      'Practical technology, website, funnel, and marketing strategy consulting from VelloreMedia for small businesses and growing companies.',
    primaryKeyword: 'Digital Growth Consulting in Vellore',
    secondaryKeywords: [
      'Digital Consulting Agency',
      'Business Digital Transformation Consulting',
      'Small Business Digital Advisor',
    ],
    summary:
      'Clear, jargon-free guidance on what to build first, which marketing channels fit your budget, and how to connect software with growth.',
    image: '/images/velloremedia/work-web-platform.svg',
    tags: ['Growth Strategy', '90-Day Roadmap', 'Stack Audit', 'Conversion Review', 'TN Market Fit'],
    startingPriceLabel: 'Consultation — [Pending Approval]',
    priceStatus: 'pending_approval',
    velloreLandingSlug: '/services/digital-consulting',
    deliverables: [
      'Audit of your current website, analytics, search presence, and funnels',
      'Prioritized 90-day technology and marketing execution roadmap',
      'Tool selection and build-vs-buy cost guidance',
      'Conversion bottleneck review across mobile and desktop journeys',
    ],
    stackOrChannels: ['Tech Architecture', 'Funnel Strategy', 'SEO Roadmaps', 'Ad Budget Planning'],
    idealFor: [
      'Founders launching a new venture who want a realistic digital blueprint',
      'Established traditional businesses in Tamil Nadu transitioning online',
    ],
    faqs: [
      {
        question: 'Who is digital consulting best suited for?',
        answer:
          'It is ideal for business owners who want honest advice on priorities and budgets before committing to custom software, a website rebuild, or monthly ad retainers.',
      },
      {
        question: 'What deliverables come out of a consulting engagement?',
        answer:
          'You receive a clear audit of your existing digital assets, prioritized 90-day recommendations, realistic tech/channel choices, and phased scope guidance.',
      },
      {
        question: 'Do you advise small traditional businesses in Vellore going digital for the first time?',
        answer:
          'Yes. We explain web, app, SEO, and marketing choices in simple practical terms so first-time buyers avoid unnecessary subscriptions or bloated quotes.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceCatalogItem | undefined {
  return SERVICE_CATALOG.find((item) => item.slug === slug);
}
