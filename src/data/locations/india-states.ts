import type { ServiceFaqItem } from '@/data/services/service-catalog';

export interface IndiaStateEntry {
  slug: string;
  name: string;
  type: 'state' | 'union-territory';
  capital: string;
  majorCommercialHubs: string[];
  keyIndustries: string[];
  localContext: string;
  faqs: ServiceFaqItem[];
  indexable: boolean;
}

export const INDIA_STATES_AND_UTS: IndiaStateEntry[] = [
  {
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    type: 'state',
    capital: 'Chennai',
    majorCommercialHubs: ['Vellore', 'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Hosur', 'Tiruppur', 'Erode'],
    keyIndustries: ['IT & Software', 'Manufacturing & Auto', 'Textiles & Apparel', 'Healthcare', 'Education', 'Retail & D2C'],
    localContext:
      'Tamil Nadu is VelloreMedia’s primary home market. From our base in Vellore, we serve small businesses, institutions, and growing enterprises across all 38 districts with bilingual English & Tamil digital execution.',
    faqs: [
      {
        question: 'Does VelloreMedia serve every district in Tamil Nadu?',
        answer:
          'Yes. While our primary hub is in Vellore, we work actively with businesses across all 38 districts of Tamil Nadu through local meetings in the Vellore belt and structured remote delivery statewide.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    type: 'state',
    capital: 'Amaravati',
    majorCommercialHubs: ['Tirupati', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Chittoor'],
    keyIndustries: ['Healthcare', 'Education', 'Agro-Processing', 'Ports & Logistics', 'Retail'],
    localContext:
      'Bordering Vellore directly via Chittoor and Tirupati, Andhra Pradesh businesses collaborate closely with VelloreMedia for websites, custom billing software, SEO, and regional Reels & Meta Ads.',
    faqs: [
      {
        question: 'How close is VelloreMedia to Chittoor and Tirupati businesses?',
        answer:
          'Vellore sits right on the Tamil Nadu–Andhra Pradesh corridor, making both on-site and remote collaboration simple for businesses in Chittoor, Tirupati, and across Andhra Pradesh.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'karnataka',
    name: 'Karnataka',
    type: 'state',
    capital: 'Bengaluru',
    majorCommercialHubs: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi-Dharwad', 'Belagavi'],
    keyIndustries: ['Technology & Startups', 'SaaS', 'Healthcare', 'Education', 'E-Commerce'],
    localContext:
      'Connected directly along the Vellore–Krishnagiri–Hosur–Bengaluru highway, Karnataka startups and SMEs partner with VelloreMedia for Next.js web apps, custom software MVPs, SEO, and performance ad management without metro-level agency overhead.',
    faqs: [
      {
        question: 'Why do Bengaluru and Karnataka businesses work with VelloreMedia?',
        answer:
          'Clients get clean modern engineering (Next.js, React, custom software, mobile apps) and full-funnel marketing at practical small-business pricing with fast communication.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'kerala',
    name: 'Kerala',
    type: 'state',
    capital: 'Thiruvananthapuram',
    majorCommercialHubs: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kottayam'],
    keyIndustries: ['Hospitality & Tourism', 'Healthcare', 'Retail & Gold', 'Education', 'Export Trade'],
    localContext:
      'Kerala’s clinics, hospitality brands, and D2C retailers rely on strong mobile websites, Instagram Reels storytelling, and local Google Search visibility—all managed cleanly by VelloreMedia.',
    faqs: [
      {
        question: 'Do you support hospitality and healthcare brands in Kerala?',
        answer:
          'Yes. We build fast booking websites, local SEO foundations, and Reels + Meta Ads campaigns tailored for clinics, resorts, and consumer brands across Kerala.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'telangana',
    name: 'Telangana',
    type: 'state',
    capital: 'Hyderabad',
    majorCommercialHubs: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
    keyIndustries: ['IT & Pharma', 'Healthcare', 'Real Estate', 'Education', 'D2C Brands'],
    localContext:
      'For fast-moving businesses in Hyderabad and growing Telangana districts, VelloreMedia delivers SEO-ready websites, custom internal dashboards, Google Ads, and short-form video production.',
    faqs: [
      {
        question: 'Can VelloreMedia handle remote software and marketing retainers for Telangana?',
        answer:
          'Yes. We run milestone-driven engineering sprints and weekly performance syncs for clients across Hyderabad and Telangana.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'maharashtra',
    name: 'Maharashtra',
    type: 'state',
    capital: 'Mumbai',
    majorCommercialHubs: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad'],
    keyIndustries: ['Finance & Consulting', 'Manufacturing', 'E-Commerce', 'Real Estate', 'Media'],
    localContext:
      'Maharashtra SMEs, consultants, and D2C brands work with VelloreMedia for high-speed websites, custom SaaS portals, Reels video editing, and ROAS-focused paid media management.',
    faqs: [
      {
        question: 'Do you serve Mumbai and Pune businesses remotely?',
        answer:
          'Yes. Our remote delivery workflow covers discovery, staging reviews, SEO audits, and ad reporting seamlessly for Maharashtra clients.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'delhi',
    name: 'Delhi (NCT)',
    type: 'union-territory',
    capital: 'New Delhi',
    majorCommercialHubs: ['New Delhi', 'South Delhi', 'Connaught Place', 'Dwarka', 'Rohini'],
    keyIndustries: ['B2B Services', 'Education & Coaching', 'D2C Retail', 'Healthcare', 'Legal & Advisory'],
    localContext:
      'Businesses across Delhi NCR partner with VelloreMedia for competitive Google Ads management, technical SEO, Next.js landing pages, and scalable Instagram Reels editing.',
    faqs: [
      {
        question: 'Can VelloreMedia manage Google Ads and SEO in competitive NCR markets?',
        answer:
          'Yes. We focus on high-intent commercial keywords, strict negative keyword hygiene, and fast conversion landing pages.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'gujarat',
    name: 'Gujarat',
    type: 'state',
    capital: 'Gandhinagar',
    majorCommercialHubs: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Vapi'],
    keyIndustries: ['Textiles & Diamonds', 'Chemicals & Pharma', 'B2B Manufacturing', 'E-Commerce'],
    localContext:
      'Gujarat manufacturers, exporters, and D2C merchants use VelloreMedia’s B2B websites, custom inventory/order portals, and Google Search campaigns to reach pan-India buyers.',
    faqs: [
      {
        question: 'Do you build B2B product catalog websites for Gujarat manufacturers?',
        answer:
          'Yes. We design fast B2B catalog and inquiry portals built to convert distributor and wholesale traffic across India.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'west-bengal',
    name: 'West Bengal',
    type: 'state',
    capital: 'Kolkata',
    majorCommercialHubs: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol'],
    keyIndustries: ['Retail & Apparels', 'Education', 'Healthcare', 'Logistics', 'Professional Services'],
    localContext:
      'From Kolkata retail brands to Siliguri hospitality and education businesses, VelloreMedia builds mobile-friendly web stores, local SEO, and social growth campaigns.',
    faqs: [
      {
        question: 'What services are most popular for West Bengal SMEs?',
        answer:
          'E-commerce websites, Local SEO, Meta Ads, and Instagram Reels editing for retail and service brands.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'rajasthan',
    name: 'Rajasthan',
    type: 'state',
    capital: 'Jaipur',
    majorCommercialHubs: ['Jaipur', 'Udaipur', 'Jodhpur', 'Kota', 'Ajmer'],
    keyIndustries: ['Tourism & Hospitality', 'Handicrafts & Jewelry', 'Education & Coaching', 'Real Estate'],
    localContext:
      'Rajasthan’s hospitality, D2C handicraft, and education sectors leverage VelloreMedia’s booking websites, visual storytelling Reels, and search marketing.',
    faqs: [
      {
        question: 'Can you help D2C jewelry and handicraft brands in Jaipur?',
        answer:
          'Yes. We build clean e-commerce storefronts paired with Instagram Reels editing and Meta conversion campaigns.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    type: 'state',
    capital: 'Lucknow',
    majorCommercialHubs: ['Noida', 'Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Ghaziabad'],
    keyIndustries: ['IT & Startups', 'Education', 'Manufacturing', 'Healthcare', 'Retail'],
    localContext:
      'Startups in Noida and growing businesses across Lucknow, Kanpur, and Varanasi partner with VelloreMedia for custom software, business websites, and lead-generation ads.',
    faqs: [
      {
        question: 'Do you work with Noida and Lucknow businesses?',
        answer:
          'Yes, our team supports both software engineering and full-funnel digital marketing remotely across Uttar Pradesh.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    type: 'state',
    capital: 'Bhopal',
    majorCommercialHubs: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
    keyIndustries: ['Education', 'Agro & Food Processing', 'Healthcare', 'Retail', 'IT Services'],
    localContext:
      'Indore and Bhopal’s growing business hubs partner with VelloreMedia for affordable starter websites, local search optimization, and Reels marketing.',
    faqs: [
      {
        question: 'Are starter web packages available for Madhya Pradesh small businesses?',
        answer:
          'Yes. Our starter website and local SEO packages are built specifically to stay accessible for growing regional businesses.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'punjab',
    name: 'Punjab',
    type: 'state',
    capital: 'Chandigarh',
    majorCommercialHubs: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Mohali'],
    keyIndustries: ['Apparel & Hosiery', 'Agro-Machinery', 'Education & Immigration', 'Hospitality'],
    localContext:
      'Punjab manufacturers, coaching institutes, and D2C brands work with VelloreMedia for high-converting websites, Google Ads, and engaging short-form video.',
    faqs: [
      {
        question: 'Do you support B2B exporters in Ludhiana and Jalandhar?',
        answer:
          'Yes, we create fast international-ready business websites and technical SEO setups.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'haryana',
    name: 'Haryana',
    type: 'state',
    capital: 'Chandigarh',
    majorCommercialHubs: ['Gurugram', 'Faridabad', 'Panipat', 'Karnal', 'Ambala'],
    keyIndustries: ['Corporate & SaaS', 'Textiles & Home Furnishings', 'Healthcare', 'Automotive'],
    localContext:
      'From Gurugram startups to Panipat textile exporters, VelloreMedia delivers custom web apps, B2B websites, SEO, and performance ad management.',
    faqs: [
      {
        question: 'Can VelloreMedia build custom SaaS or internal portals for Haryana teams?',
        answer:
          'Yes. We build Next.js, TypeScript, and REST API web applications tailored to team workflows.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'puducherry',
    name: 'Puducherry',
    type: 'union-territory',
    capital: 'Puducherry',
    majorCommercialHubs: ['Puducherry', 'Karaikal', 'Oulgaret'],
    keyIndustries: ['Tourism & Hospitality', 'Education', 'Clinics', 'Boutique Retail'],
    localContext:
      'Neighbouring Tamil Nadu, Puducherry hospitality, wellness, and boutique businesses work closely with VelloreMedia for bilingual websites, Local SEO, and Instagram Reels.',
    faqs: [
      {
        question: 'Do you work with hospitality and retail brands in Puducherry?',
        answer:
          'Yes. Our proximity in Tamil Nadu makes collaboration easy for resorts, clinics, cafes, and stores across Puducherry.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'chandigarh',
    name: 'Chandigarh',
    type: 'union-territory',
    capital: 'Chandigarh',
    majorCommercialHubs: ['Chandigarh Sector Hubs', 'IT Park'],
    keyIndustries: ['Consulting', 'Healthcare', 'Education', 'Retail'],
    localContext:
      'Chandigarh service firms and clinics use VelloreMedia’s fast websites, Local SEO, and Google Search Ads to capture steady enquiries.',
    faqs: [
      {
        question: 'How are remote consultations scheduled for Chandigarh clients?',
        answer:
          'Via video discovery sessions, clear written scope documents, and shared staging URLs.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'odisha',
    name: 'Odisha',
    type: 'state',
    capital: 'Bhubaneswar',
    majorCommercialHubs: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri'],
    keyIndustries: ['Education & IT', 'Mining & Industrial', 'Tourism', 'Healthcare'],
    localContext:
      'Odisha’s expanding IT, education, and tourism businesses collaborate with VelloreMedia for modern websites, custom dashboards, and search growth.',
    faqs: [
      {
        question: 'Does VelloreMedia build institution and portal websites for Odisha?',
        answer:
          'Yes, including admissions inquiry flows, course pages, and fast mobile navigation.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'bihar',
    name: 'Bihar',
    type: 'state',
    capital: 'Patna',
    majorCommercialHubs: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
    keyIndustries: ['Education & Coaching', 'Healthcare', 'Retail', 'Agri-Trade'],
    localContext:
      'Growing coaching institutes, clinics, and retail businesses across Bihar adopt VelloreMedia’s affordable websites, mobile apps, and local Google visibility services.',
    faqs: [
      {
        question: 'Can coaching institutes in Patna launch mobile apps and websites together?',
        answer:
          'Yes, we engineer integrated web portals and companion Android/iOS apps.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'assam',
    name: 'Assam',
    type: 'state',
    capital: 'Dispur',
    majorCommercialHubs: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat'],
    keyIndustries: ['Tea & Agro Trade', 'Tourism', 'Healthcare', 'Retail'],
    localContext:
      'Guwahati and Assam businesses work with VelloreMedia for e-commerce storefronts, brand content creation, and regional search marketing.',
    faqs: [
      {
        question: 'Do you build D2C e-commerce websites for regional specialty brands?',
        answer:
          'Yes, with fast mobile checkout flows, SEO structure, and Meta Ads support.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'jharkhand',
    name: 'Jharkhand',
    type: 'state',
    capital: 'Ranchi',
    majorCommercialHubs: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro'],
    keyIndustries: ['Industrial & Engineering', 'Healthcare', 'Education', 'Retail'],
    localContext:
      'Businesses across Ranchi and Jamshedpur use VelloreMedia’s B2B websites, internal workflow software, and SEO services.',
    faqs: [
      {
        question: 'Can VelloreMedia build internal inventory or CRM tools remotely?',
        answer:
          'Yes, delivered in clear milestones with staff walkthroughs.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    type: 'state',
    capital: 'Raipur',
    majorCommercialHubs: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba'],
    keyIndustries: ['Industrial Trading', 'Education', 'Healthcare', 'Retail'],
    localContext:
      'Raipur and Bhilai businesses partner with VelloreMedia for crisp business websites, Local SEO, and targeted lead ads.',
    faqs: [
      {
        question: 'Do you support small business website launches in Chhattisgarh?',
        answer:
          'Yes, with transparent starter packages and ongoing support.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    type: 'state',
    capital: 'Dehradun',
    majorCommercialHubs: ['Dehradun', 'Haridwar', 'Haldwani', 'Rishikesh'],
    keyIndustries: ['Hospitality & Wellness', 'Education', 'Ayurveda & D2C', 'Tourism'],
    localContext:
      'Hospitality retreats, schools, and wellness brands in Uttarakhand leverage VelloreMedia’s booking websites, SEO, and Instagram Reels editing.',
    faqs: [
      {
        question: 'Can you help wellness and tourism brands grow organic bookings?',
        answer:
          'Yes, by combining fast direct-booking sites with Local SEO and Reels storytelling.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    type: 'state',
    capital: 'Shimla',
    majorCommercialHubs: ['Shimla', 'Solan', 'Dharamshala', 'Mandi', 'Baddi'],
    keyIndustries: ['Tourism & Stays', 'Pharma Manufacturing', 'Horticulture & D2C'],
    localContext:
      'From Baddi manufacturers to Himalayan hospitality brands, VelloreMedia builds reliable web platforms and digital marketing funnels.',
    faqs: [
      {
        question: 'Do you work with hospitality and manufacturing businesses remotely?',
        answer:
          'Yes, we support clients across India with structured onboarding and reporting.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'goa',
    name: 'Goa',
    type: 'state',
    capital: 'Panaji',
    majorCommercialHubs: ['Panaji', 'Margao', 'Mapusa', 'Vasco da Gama'],
    keyIndustries: ['Hospitality & Tourism', 'Real Estate', 'Boutique F&B', 'Experiences'],
    localContext:
      'Goa’s boutique resorts, restaurants, and lifestyle brands partner with VelloreMedia for high-impact websites, Reels editing, and Meta Ads.',
    faqs: [
      {
        question: 'Can you edit Instagram Reels for hospitality & lifestyle brands?',
        answer:
          'Yes. You send raw clips and we deliver polished, high-retention Reels weekly.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'jammu-and-kashmir',
    name: 'Jammu and Kashmir',
    type: 'union-territory',
    capital: 'Srinagar / Jammu',
    majorCommercialHubs: ['Srinagar', 'Jammu', 'Anantnag'],
    keyIndustries: ['Tourism & Hospitality', 'D2C Dry Fruits & Crafts', 'Education'],
    localContext:
      'Specialty D2C sellers and hospitality operators across Jammu and Kashmir work with VelloreMedia for e-commerce websites and pan-India digital ads.',
    faqs: [
      {
        question: 'Can D2C specialty brands sell across India using VelloreMedia websites?',
        answer:
          'Yes, we build fast e-commerce sites designed for nationwide orders and mobile checkout.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'tripura',
    name: 'Tripura',
    type: 'state',
    capital: 'Agartala',
    majorCommercialHubs: ['Agartala', 'Udaipur'],
    keyIndustries: ['Local Commerce', 'Education', 'Agro & Bamboo Crafts'],
    localContext:
      'Agartala entrepreneurs and local businesses partner with VelloreMedia for affordable websites, SEO basics, and social media creatives.',
    faqs: [
      {
        question: 'Are starter websites affordable for first-time online businesses?',
        answer:
          'Yes. We design starter packages specifically for first-time small business owners.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'meghalaya',
    name: 'Meghalaya',
    type: 'state',
    capital: 'Shillong',
    majorCommercialHubs: ['Shillong', 'Tura'],
    keyIndustries: ['Tourism', 'Education', 'Creative & Retail'],
    localContext:
      'Shillong hospitality, retail, and creative businesses work with VelloreMedia for mobile-first sites and Instagram Reels growth.',
    faqs: [
      {
        question: 'How do remote projects run with Meghalaya businesses?',
        answer:
          'Through online discovery calls, shared preview links, and clear milestone check-ins.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'manipur',
    name: 'Manipur',
    type: 'state',
    capital: 'Imphal',
    majorCommercialHubs: ['Imphal', 'Thoubal'],
    keyIndustries: ['Handloom & D2C', 'Education', 'Local Services'],
    localContext:
      'Imphal retail and D2C brands use VelloreMedia’s web storefronts and Meta Ads to reach buyers both locally and across India.',
    faqs: [
      {
        question: 'Can you help handloom and D2C brands reach national buyers?',
        answer:
          'Yes, with e-commerce websites paired with Meta Ads and Reels content.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'nagaland',
    name: 'Nagaland',
    type: 'state',
    capital: 'Kohima',
    majorCommercialHubs: ['Kohima', 'Dimapur'],
    keyIndustries: ['Retail', 'Hospitality', 'Agro & Craft D2C'],
    localContext:
      'Dimapur and Kohima businesses partner with VelloreMedia for clean websites, Local SEO, and social media content creation.',
    faqs: [
      {
        question: 'Do you provide ongoing website maintenance after launch?',
        answer:
          'Yes, optional support and content-update plans are available after handover.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    type: 'state',
    capital: 'Itanagar',
    majorCommercialHubs: ['Itanagar', 'Naharlagun', 'Pasighat'],
    keyIndustries: ['Eco-Tourism', 'Local Retail', 'Service Businesses'],
    localContext:
      'Itanagar tourism operators and local ventures build reliable online visibility with VelloreMedia’s lightweight websites and SEO.',
    faqs: [
      {
        question: 'Why are lightweight websites important in hilly regions?',
        answer:
          'Fast, optimized pages load smoothly even on variable mobile connections.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'mizoram',
    name: 'Mizoram',
    type: 'state',
    capital: 'Aizawl',
    majorCommercialHubs: ['Aizawl', 'Lunglei'],
    keyIndustries: ['Retail', 'Education', 'Hospitality'],
    localContext:
      'Aizawl businesses collaborate remotely with VelloreMedia for modern websites, Reels editing, and social media marketing.',
    faqs: [
      {
        question: 'Can we start with social media content creation and a simple website?',
        answer:
          'Yes, our modular starter approach lets you launch essentials first and expand later.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'sikkim',
    name: 'Sikkim',
    type: 'state',
    capital: 'Gangtok',
    majorCommercialHubs: ['Gangtok', 'Namchi'],
    keyIndustries: ['Tourism & Hotels', 'Organic D2C', 'Local Services'],
    localContext:
      'Gangtok hotels, tour operators, and organic D2C brands leverage VelloreMedia’s direct-booking websites and Google Search campaigns.',
    faqs: [
      {
        question: 'Do you build direct enquiry websites for hotels and tour operators?',
        answer:
          'Yes, with itinerary showcases, WhatsApp enquiry buttons, and Local SEO.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'ladakh',
    name: 'Ladakh',
    type: 'union-territory',
    capital: 'Leh',
    majorCommercialHubs: ['Leh', 'Kargil'],
    keyIndustries: ['Adventure & Hospitality', 'Local Crafts'],
    localContext:
      'Leh hospitality and travel brands use fast websites, seasonal Google Ads, and Instagram Reels to capture direct tourist bookings.',
    faqs: [
      {
        question: 'Can seasonal businesses run campaigns only during peak months?',
        answer:
          'Yes, Google and Meta ad campaigns can be scaled up or paused around your peak travel season.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'andaman-and-nicobar-islands',
    name: 'Andaman and Nicobar Islands',
    type: 'union-territory',
    capital: 'Sri Vijaya Puram (Port Blair)',
    majorCommercialHubs: ['Port Blair', 'Havelock'],
    keyIndustries: ['Tourism & Resorts', 'Marine & Local Services'],
    localContext:
      'Island hospitality and tour operators use VelloreMedia’s fast mobile websites and search marketing to attract domestic travelers.',
    faqs: [
      {
        question: 'Do your websites work well on mobile data connections?',
        answer:
          'Yes, we optimize image sizes and bundle weights specifically for mobile speed.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'dadra-and-nagar-haveli-and-daman-and-diu',
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'union-territory',
    capital: 'Daman',
    majorCommercialHubs: ['Silvassa', 'Daman', 'Diu'],
    keyIndustries: ['Manufacturing & Plastics', 'Tourism', 'Logistics'],
    localContext:
      'Industrial units in Silvassa and hospitality businesses in Daman & Diu use VelloreMedia for B2B websites, custom portals, and SEO.',
    faqs: [
      {
        question: 'Do you support B2B manufacturing websites?',
        answer:
          'Yes, including product specifications, dealer inquiry forms, and technical SEO.',
      },
    ],
    indexable: true,
  },
  {
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    type: 'union-territory',
    capital: 'Kavaratti',
    majorCommercialHubs: ['Kavaratti', 'Agatti'],
    keyIndustries: ['Eco-Tourism', 'Local Trade'],
    localContext:
      'Hospitality and local businesses in Lakshadweep can launch lightweight, accessible websites and digital presence with VelloreMedia.',
    faqs: [
      {
        question: 'Can small tourism operators launch an affordable starter site?',
        answer:
          'Yes, our starter package covers core pages, mobile speed, and direct enquiry links.',
      },
    ],
    indexable: true,
  },
];

export function getIndiaStateBySlug(slug: string): IndiaStateEntry | undefined {
  return INDIA_STATES_AND_UTS.find((item) => item.slug === slug);
}
