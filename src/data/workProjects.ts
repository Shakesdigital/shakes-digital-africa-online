export interface WorkProject {
  slug: string;
  name: string;
  category: string;
  sector: string;
  image: string;
  alt: string;
  url: string;
  summary: string;
  challenge: string;
  solution: string;
  details: string[];
}

export const workProjects: WorkProject[] = [
  {
    slug: "shakes-travel",
    name: "Shakes Travel",
    category: "Travel website",
    sector: "Tourism & Hospitality",
    image: "/work/shakes-travel.png",
    alt: "Screenshot of the Shakes Travel homepage featuring Uganda safari journeys",
    url: "https://shakestravel.com/",
    summary: "A welcoming digital front door for safari journeys and adventure experiences across Uganda.",
    challenge: "Travelers need a clear way to understand Uganda's destinations, compare experiences, and begin planning with a local team.",
    solution: "We shaped a visual travel experience around Uganda's wildlife, landscapes, and community encounters, with clear paths into journeys, destinations, and trip planning.",
    details: ["Destination and safari discovery", "Travel planning calls to action", "Environmental stewardship story"]
  },
  {
    slug: "engatuny-tours-and-travel",
    name: "Engatuny Tours & Travel",
    category: "Tourism website",
    sector: "Tourism & Hospitality",
    image: "/work/engatuny.png",
    alt: "Screenshot of the Engatuny Tours and Travel homepage with Uganda highlands in the background",
    url: "https://engatunytoursandtravel.com/",
    summary: "A lion-hearted Uganda travel brand brought to life through local stories, journeys, and practical trip planning.",
    challenge: "Engatuny needed a distinctive online presence that could express its Karamoja roots while helping travelers explore and enquire about tours.",
    solution: "We built a story-led travel website with featured itineraries, clear enquiry routes, and space for the cultural identity behind the brand.",
    details: ["Tour and destination discovery", "Story-led brand experience", "Direct journey enquiries"]
  },
  {
    slug: "jackfruit-safaris-uganda",
    name: "Jackfruit Safaris Uganda",
    category: "Safari platform",
    sector: "Tourism & Hospitality",
    image: "/work/jackfruit-safaris.png",
    alt: "Screenshot of the Jackfruit Safaris Uganda homepage and safari planning call to action",
    url: "https://jackfruitsafarisuganda.com/",
    summary: "A locally guided safari experience made easier to explore, compare, and plan online.",
    challenge: "Safari guests need confidence in the operator, a useful view of routes and experiences, and a simple way to start a conversation.",
    solution: "We created a content-rich website that brings itineraries, local expertise, reviews, and quote requests together in one journey.",
    details: ["Safari itinerary browsing", "Local expertise and traveler stories", "Quote and planning pathways"]
  },
  {
    slug: "trek-africa-guide",
    name: "Trek Africa Guide",
    category: "Travel guide platform",
    sector: "Tourism & Hospitality",
    image: "/work/trek-africa-guide.png",
    alt: "Screenshot of Trek Africa Guide's homepage with its Explore Africa with context headline",
    url: "https://trekafricaguide.com/",
    summary: "An independent travel catalogue and planning companion for discovering destinations, attractions, activities, and stays across Africa.",
    challenge: "Travelers need a clearer way to explore African destinations and compare the places and experiences that could shape a route.",
    solution: "We brought regional and country guides, attractions, activities, accommodation, and practical travel insights into one discovery experience, with clear paths onward to booking partners.",
    details: ["Destination and regional guides", "Attraction, activity, and stay discovery", "Travel insights for informed trip planning"]
  },
  {
    slug: "foscod",
    name: "Foundation for Sustainable Community-Based Development",
    category: "Development website",
    sector: "Non-Profit & Organizations",
    image: "/work/foscod.png",
    alt: "Screenshot of FOSCOD's homepage showing community-led clean energy work in Uganda",
    url: "https://foscod.org/",
    summary: "A community-centered digital presence for clean energy, livelihoods, learning, and sustainable development work.",
    challenge: "A development organization needs to make its community priorities and ways to participate clear to learners, partners, and supporters.",
    solution: "We organized FOSCOD's programs, impact information, and participation pathways around its locally led work in Buikwe District and beyond.",
    details: ["Community program pathways", "Verified impact information", "Volunteer, learning, and partnership routes"]
  },
  {
    slug: "market-mi",
    name: "Market MI",
    category: "Digital application",
    sector: "Small & Medium Enterprises",
    image: "/work/market-mi.png",
    alt: "Screenshot of Market MI, a focused marketing workspace for business growth",
    url: "https://marketmi.online/",
    summary: "A focused marketing workspace that helps businesses connect research, strategy, content, leads, and outreach.",
    challenge: "Small businesses often manage marketing research, planning, campaigns, and follow-up in disconnected places.",
    solution: "Market MI brings those marketing activities into a workspace guided by a business profile, so useful work can stay connected to the audience and goals.",
    details: ["Market research and strategy", "Campaigns and content creation", "Lead research and outreach"]
  }
];

export const getWorkProject = (slug: string) => workProjects.find((project) => project.slug === slug);
