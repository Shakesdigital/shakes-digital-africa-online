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
    summary: "A travel website introducing safari journeys and adventure experiences across Uganda.",
    challenge: "The public website brings destinations and safari experiences into one place for visitors exploring a Uganda trip.",
    solution: "The site presents journeys, destinations, and ways to begin a travel enquiry.",
    details: ["Destination and safari information", "Trip planning enquiry paths", "Travel and conservation content"]
  },
  {
    slug: "engatuny-tours-and-travel",
    name: "Engatuny Tours & Travel",
    category: "Tourism website",
    sector: "Tourism & Hospitality",
    image: "/work/engatuny.png",
    alt: "Screenshot of the Engatuny Tours and Travel homepage with Uganda highlands in the background",
    url: "https://engatunytoursandtravel.com/",
    summary: "A travel website presenting tours, destinations, and the identity of the Engatuny brand.",
    challenge: "The public site gives visitors a place to explore tours and learn more about Engatuny's travel offer.",
    solution: "The experience combines travel information, brand storytelling, and enquiry routes.",
    details: ["Tour and destination information", "Brand and travel stories", "Tour enquiry paths"]
  },
  {
    slug: "jackfruit-safaris-uganda",
    name: "Jackfruit Safaris Uganda",
    category: "Safari platform",
    sector: "Tourism & Hospitality",
    image: "/work/jackfruit-safaris.png",
    alt: "Screenshot of the Jackfruit Safaris Uganda homepage and safari planning call to action",
    url: "https://jackfruitsafarisuganda.com/",
    summary: "A safari website presenting Uganda itineraries and ways to enquire about a trip.",
    challenge: "The public website introduces safari options and helps visitors find information for planning a journey.",
    solution: "The site brings itineraries, travel information, and enquiry routes together.",
    details: ["Safari itinerary information", "Travel and destination content", "Trip enquiry paths"]
  },
  {
    slug: "trek-africa-guide",
    name: "Trek Africa Guide",
    category: "Travel guide platform",
    sector: "Tourism & Hospitality",
    image: "/work/trek-africa-guide.png",
    alt: "Screenshot of Trek Africa Guide's homepage with its Explore Africa with context headline",
    url: "https://trekafricaguide.com/",
    summary: "A travel guide website for exploring destinations, attractions, activities, and stays across Africa.",
    challenge: "The public site organizes travel information that visitors can use while exploring destinations and experiences.",
    solution: "The guide brings regional information, places to visit, accommodation, and travel insights into one discovery experience.",
    details: ["Destination and regional guides", "Attraction, activity, and stay information", "Practical travel insights"]
  },
  {
    slug: "foscod",
    name: "Foundation for Sustainable Community-Based Development",
    category: "Development website",
    sector: "Non-Profit & Organizations",
    image: "/work/foscod.png",
    alt: "Screenshot of FOSCOD's homepage showing community-led clean energy work in Uganda",
    url: "https://foscod.org/",
    summary: "A website presenting FOSCOD's community development programs and ways to learn about its work.",
    challenge: "The public site introduces FOSCOD's programs and provides information for people interested in its work.",
    solution: "The website organizes program information and participation pathways in one place.",
    details: ["Program information", "Learning and participation routes", "Organization and contact details"]
  },
  {
    slug: "market-mi",
    name: "Market MI",
    category: "Digital application",
    sector: "Small & Medium Enterprises",
    image: "/work/market-mi.png",
    alt: "Screenshot of Market MI, a focused marketing workspace for business growth",
    url: "https://marketmi.online/",
    summary: "A marketing workspace bringing research, strategy, content, leads, and outreach into one product.",
    challenge: "The application provides a connected workspace for common marketing planning and execution tasks.",
    solution: "Market MI organizes research, planning, content, and outreach around a business profile and its goals.",
    details: ["Market research and strategy", "Campaigns and content creation", "Lead research and outreach"]
  }
];

export const getWorkProject = (slug: string) => workProjects.find((project) => project.slug === slug);
