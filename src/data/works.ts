export type CaseStudy = {
  summary: string;
  segment: string;
  why: string;
  solution: string;
  reach: string[];
  impact: string;
};

export type Work = {
  slug: string;
  brand: string;
  title: string;
  year: string;
  sector: string;
  category: string[];
  thumbnail: string;
  /* Dominant colour of the thumbnail — used to tint the card's info bar */
  accent: string;
  embedUrl: string;
  embedType: "youtube" | "instagram";
  description: string;
  caseStudy?: CaseStudy;
};

const works: Work[] = [
  {
    slug: "banno-ki-rasm",
    brand: "Medanta Hospital",
    title: "Banno Ki Rasm",
    year: "2024",
    sector: "Healthcare",
    category: ["Brand Film"],
    thumbnail: "https://img.youtube.com/vi/E0FbGMRbsV0/hqdefault.jpg",
    accent: "#7a1f2b",
    embedUrl: "https://www.youtube.com/embed/E0FbGMRbsV0",
    embedType: "youtube",
    description:
      "A breast cancer awareness campaign film that reimagines the monthly self-breast examination as a cultural ritual, a tradition of care passed down from mother to daughter, dadi to poti.",
    caseStudy: {
      summary:
        "Banno Ki Rasm is a breast cancer awareness campaign film created by a-tom. for Medanta Hospital. The film reimagines the monthly self-breast examination not as a medical obligation but as a cultural ritual, a tradition of care passed down from mother to daughter, dadi to poti. Set against the warmth of Indian wedding ceremonies and womanhood rituals, the film uses a song-led narrative to make an important health message feel celebratory rather than clinical.",
      segment: "Healthcare, Medanta Hospital",
      why:
        "1 in 8 women will face breast cancer in their lifetime. Despite this, most women visit doctors only when it is already too late. Breast cancer is highly treatable when detected early, and something as simple as a monthly self-breast examination can make the difference. Yet awareness around this practice remains dangerously low, especially in a country like India. The challenge was not just to inform women about self-examination. It was to make it feel less intimidating. A standard instruction video was never going to achieve that. It needed to be something women would hold on to, share with each other, and remember.",
      solution:
        "a-tom. drew from the deep cultural familiarity of Indian womanhood rituals, including the half saree ceremony, the ritushuddhi, and the wedding traditions, and proposed a simple but powerful reframe: what if the monthly self-breast exam became a rasm, a tradition, a ceremony in itself? The campaign film, titled Banno Ki Rasm, built this idea into a song-driven narrative centered around a young woman turning 20, the age at which monthly self-checks should begin. Instead of fear-driven messaging, the film used grace, celebration, and intergenerational warmth to deliver the message. The self-exam was positioned not as a medical task to remember, but as a ritual to celebrate: Har Banno Ki Rasm.",
      reach: [
        "Medanta Hospital Instagram: 1.5 million views, 5K likes, 1.75K shares, 111 comments, 76 reposts",
        "Medanta Hospital LinkedIn: 500 likes, 112 reposts, 40 comments",
        "Legends of Marketing repost: 2.4 million views, 109K likes, 220K shares, 1,789 reposts",
        "Social Samosa repost: 1.2 million views, 21.2K likes, 36.3K shares",
        "Best Ads Page repost: 1.6 million views, 42.5K likes, 36.6K shares",
        "Social Media Dissect repost: 2.4 million views, 16.4K likes",
        "Total views crossed 8 million across platforms.",
        "Featured in Campaign India, Social Samosa, MediCircle, MI Newsdesk, and The Healthcare Magazine.",
      ],
      impact:
        "Breast cancer is a disease most Indian women only confront when it is already too late. The self-examination that could change that felt clinical, unfamiliar, and easy to ignore. Banno Ki Rasm changed that entirely, not by explaining the exam better, but by making women feel differently about it. By rooting the message inside the warmth of Indian womanhood rituals, the film transformed something so scary and foreign into something celebratory and intimate. A tradition. That is what made it travel. Not its information, but its truth. Doctors shared it. Women shared it in groups without being asked. It crossed millions of views not because it was boosted aggressively, but because it made every woman who watched it feel understood. It normalised a conversation that had long been avoided.",
    },
  },
  {
    slug: "abhi-book-abhi-go",
    brand: "Abhibus",
    title: "Abhi Book Abhi Go",
    year: "2024",
    sector: "Travel",
    category: ["Brand Film", "Social Media"],
    thumbnail: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    accent: "#1f5673",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLlQsAjEjbxOS-JmIYms-fdmjC8MkpwcT8",
    embedType: "youtube",
    description:
      "A digital campaign built around the tagline Jahaan Dil Kare, Abhi Book Abhi Go, taking the idea of spontaneous travel and stretching it into the surreal.",
    caseStudy: {
      summary:
        "Abhi Book Abhi Go is a digital campaign created by a-tom. for Abhibus, one of India's leading bus ticketing platforms. Built around the tagline Jahaan Dil Kare, Abhi Book Abhi Go, the campaign took the idea of spontaneous travel and stretched it into the surreal. Instead of showing people booking tickets to real destinations, the ads imagined what it would look like if you could book a bus to Mars, to the ocean floor, to Moksha, or to a state of mind. A series of four short films brought this idea to life with humour, absurdity, and the distinctly Indian impulse to go wherever the heart pulls you.",
      segment: "Travel, Abhibus",
      why:
        "Bus travel in India is one of the most common and widely used modes of transport, yet the category has historically been undercelebrated in advertising. Most travel campaigns either lean into aspirational luxury or focus purely on utility and price. Abhibus needed a campaign that went beyond convenience and tapped into the emotional freedom that travel actually represents for most Indians.",
      solution:
        "a-tom. took the phrase Jahaan Dil Kare and really just ran with it. The creative idea was simple but wide open: with Abhibus, you can go anywhere, and they meant anywhere. The campaign kicked off by asking people a deliberately wrong question: Where do you want to go in life? Don't give the right answer. While this opened the door to absurd, surreal destinations like Mars, the depths of the ocean, Moksha, and inner peace, it turned each one into a short film. The result was a series of four ads that felt playful, distinctly Indian, and completely unlike anything in the travel category. Each film carried the same underlying truth: travel is not just about destinations. It is about the freedom to follow your instincts.",
      reach: [
        "Featured across Facebook, Instagram, YouTube, television, and over 500 theatres in Telangana, Andhra Pradesh, and Karnataka.",
        "The campaign ran across digital and on-ground formats simultaneously, giving it both social reach and physical presence.",
        "Featured by e4m among the Best Ads of the Fortnight alongside Swiggy.",
      ],
      impact:
        "The campaign drove a 15% increase in Abhibus app downloads and bus ticket bookings. Social media engagement crossed 10% overall across platforms, a figure that sits well above industry benchmarks for the category. What the campaign actually did was reposition Abhibus in the audience's mind, from a functional ticketing app to a brand that understood the Indian traveller's restless, spontaneous spirit. It won the Gold for Best Use of Digital Marketing / Social Media - Services at the e4m IMA South 2024 Awards. For a-tom., it was proof that even a practical product like a bus ticket can carry an emotional idea, as long as the thinking behind the work is rooted in how people actually feel about travel rather than just how they use it.",
    },
  },
  {
    slug: "homes-not-hostages",
    brand: "Sattva",
    title: "Homes, Not Hostages",
    year: "2024",
    sector: "Real Estate",
    category: ["Brand Film"],
    thumbnail: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    accent: "#3a4a5a",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLoufCXTRbKR8JulaSY4wn7cZYINpn1PuY",
    embedType: "youtube",
    description:
      "A two-film campaign for Sattva LakeRidge that placed a standard real estate offer inside two completely wrong situations, a kidnapping negotiation and a college admission interview, to make it impossible to ignore.",
    caseStudy: {
      summary:
        "Homes, Not Hostages is a two-film campaign created by a-tom. for Sattva LakeRidge, one of Bangalore's prominent residential properties by the Sattva Group. Built around the brand's 50% now, 50% on possession offer, the campaign took a deliberately absurd creative route, placing the offer inside two completely wrong situations: a kidnapping negotiation and a high-stakes college admission interview, to make a standard real estate deal impossible to ignore. The films were titled Homes, Not Hostages and Homes, Not Scams.",
      segment: "Real Estate, Sattva Group / Sattva LakeRidge",
      why:
        "Real estate advertising in India is one of the most saturated and formulaic categories in the industry. Most brands follow a very predictable template: sweeping aerial shots of the property, lifestyle imagery, soft music, and a voiceover listing amenities. The Sattva LakeRidge offer, 50% now, 50% on possession, is a meaningful financial relief for homebuyers who dread the burden of large upfront payments. But a good offer presented the same way as every other ad was never going to cut through. The challenge was not just to communicate the offer. It was to make people actually stop, watch, and remember it in a category where audiences had trained themselves to scroll past.",
      solution:
        "a-tom.'s answer was to weaponize absurdity. Instead of presenting the offer in a conventional setting, they made it the obsession of a man who brings it up at the most wildly inappropriate moments. In the first film, a kidnapper interrupts a hostage negotiation to enthusiastically pitch the 50-50 payment plan. In the second, a candidate derails a serious college admission interview with the same information. The contrast between the gravity of the situation and the cheerful irrelevance of the pitch was so jarring that it demanded attention. The absurdity made people stop. The humor made them stay. And the offer, repeated with the same manic energy across both films, lodged itself in the audience's memory precisely because it was surrounded by chaos. The message got through not despite the madness, but because of it.",
      reach: [
        "Over 3 million views across platforms.",
        "Significant organic traction on LinkedIn, where marketing professionals called it the first time a real estate brand had explored a genuinely different creative route.",
        "Multiple reuploads, reposts, and audience-led virality kept the campaign circulating well beyond its initial release window.",
        "Thousands of likes, comments, and shares came purely from the storytelling, not paid amplification alone.",
      ],
      impact:
        "The campaign generated exponential revenue for Sattva LakeRidge during its run, a strong return on creative risk. What the campaign really did was prove that real estate, one of the most risk-averse categories in Indian advertising, could be funny, shareable, and culturally resonant without compromising the seriousness of the offer underneath. LinkedIn audiences pointed out that a-tom. had addressed a genuine pain point, the anxiety of large upfront payments, through humor that felt honest rather than dismissive.",
    },
  },
  {
    slug: "papa-aur-gpt",
    brand: "Medanta Hospital",
    title: "Papa aur GPT",
    year: "2025",
    sector: "Healthcare",
    category: ["Brand Film"],
    thumbnail: "https://img.youtube.com/vi/XqzOiA77JfA/hqdefault.jpg",
    accent: "#2d3b55",
    embedUrl: "https://www.youtube.com/embed/XqzOiA77JfA",
    embedType: "youtube",
    description:
      "A healthcare awareness campaign for Medanta Hospital that used the familiar father-child dynamic around AI and GPT to start an important conversation about prostate cancer and men's health.",
    caseStudy: {
      summary:
        "Papa aur GPT is a men's health awareness campaign film created by a-tom. for Medanta Hospital. The film uses the universally recognisable dynamic of an Indian parent trying to understand new technology, in this case GPT and AI, as an emotional entry point into a conversation around prostate cancer awareness. The campaign was designed to make a topic that Indian men historically avoid feel approachable, relatable, and even warm.",
      segment: "Healthcare, Medanta Hospital",
      why:
        "Prostate cancer is one of the most underdiagnosed conditions among Indian men, primarily because conversations around men's health are still largely avoided in Indian households. Most men either delay or entirely skip screenings, and traditional awareness campaigns using clinical messaging have struggled to change that. The brief required communication that could lower the emotional barrier to these conversations without relying on fear, statistics, or clinical authority.",
      solution:
        "a-tom. identified a universal cultural moment, an Indian father learning about AI and GPT from his child, and used it as the emotional scaffolding for the health message. The film leaned into the playful, patient dynamic between an older parent and a younger generation navigating technology together, before pivoting naturally into the importance of health awareness and early screenings. By anchoring the message in a setting Indian audiences already knew emotionally, the campaign made the conversation feel familiar rather than forced. The storytelling trusted the audience to arrive at the message themselves rather than being lectured to.",
      reach: [
        "Widely shared across Instagram, LinkedIn, and YouTube.",
        "Strong organic reach driven by the cultural relatability of the father-child dynamic.",
        "Featured and discussed across healthcare and marketing communities online.",
      ],
      impact:
        "The campaign succeeded in making a health conversation that Indian men typically avoid feel like something worth having. By grounding prostate cancer awareness in the warmth of an everyday family dynamic, the film removed the clinical distance that usually prevents audiences from emotionally engaging with men's health messaging. The approach demonstrated that difficult healthcare topics do not require fear or drama to land. They require the right emotional entry point.",
    },
  },
  {
    slug: "stop-burning-your-money",
    brand: "FinOne by AngelOne",
    title: "Stop Burning Your Money",
    year: "2025",
    sector: "Finance",
    category: ["Brand Film", "Social Media"],
    thumbnail: "https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1200&q=80",
    accent: "#8a2b0f",
    embedUrl: "https://www.instagram.com/p/DI8KuhrBylv/",
    embedType: "instagram",
    description:
      "A CSR awareness campaign for FinOne by AngelOne that used stark visual metaphor, a man feeding cash into a fire in a colour-drained world, to show the emotional and financial destruction of gambling.",
    caseStudy: {
      summary:
        "Stop Burning Your Money is an awareness campaign created by a-tom. for FinOne by AngelOne, aimed at raising public consciousness around the dangers of gambling and betting in India, particularly across Tier 2 and Tier 3 cities. The goal was not just to inform but to drive users to actively take a pledge on the FinOne website. The creative challenge was to show the emotional and financial destruction of betting without relying on statistics or lectures, and to do it in a way that people would actually feel.",
      segment: "Finance / CSR, FinOne by AngelOne",
      why:
        "Gambling and betting have grown rapidly across India, with Tier 2 and Tier 3 cities increasingly exposed to online betting platforms that market themselves aggressively. The problem with most awareness campaigns around addiction and financial harm is that they either feel preachy, overly clinical, or too distant from the audience's reality. Gambling does not look deadly from the outside until it already is. It does not announce itself as destruction. It creeps in quietly, and by the time the damage is visible, it is often too late. The brief demanded communication that cut through that invisibility, something that could show the wreckage without saying a single word about it.",
      solution:
        "a-tom.'s answer was visceral and visual. The film opens on a man standing alone in a colour-drained, bleached-out world. Everything around him is grey and lifeless. His duffel bags are stuffed with cash. In front of him, a fire roars, and it is the only source of colour in the entire frame. He begins feeding the money into the flames. The fire was not just fire. It was addiction. It was debt. It was desperation made visible. By stripping all colour from the world except the flame, the film communicated everything the brief asked for without needing a single line of dialogue. The imagery was stark enough to stop a scroll and honest enough to stay.",
      reach: [
        "50,000+ pledges taken on the FinOne website within the first month of the campaign going live.",
        "Reached 51% of the 100,000 pledge goal within the first month alone.",
      ],
      impact:
        "Over fifty thousand people did not just watch the film. They took action because of it. In awareness campaigns, that conversion from passive viewer to active participant is the hardest thing to achieve, and it is almost never driven by information alone. It is driven by feeling. a-tom.'s decision to make the destruction of gambling tangible and visual rather than statistical or textual is what made the difference. The film gave people a way to feel the weight of what betting costs before asking them to do anything about it.",
    },
  },
];

export default works;

export const featuredWorks = works;

export const workCategories = ["All", "Brand Film", "Social Media"];
