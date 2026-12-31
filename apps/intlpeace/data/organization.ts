export interface TeamMember {
  name: string;
  role: string;
  location: string;
  photo: string;
  bio: string;
  website?: string;
}

export interface IpdiValue {
  title: string;
  description: string;
}

export interface FocusCountry {
  name: string;
  region: string;
  status: "Active Flagship" | "Global HQ & Diaspora" | "Expanding Presence";
  summary: string;
  focusAreas: string[];
  moreInfoComingSoon?: boolean;
  image?: string;
}

export interface FundingProject {
  id: string;
  badge: string;
  title: string;
  goalLabel: string;
  target: string;
  description: string;
  highlights: string[];
}

export const ipdiProfile = {
  name: "International Peace & Development Initiative",
  acronym: "IPDI",
  ein: "87-1690609",
  conceivedYear: 2018,
  foundedYear: 2021,
  stateOfIncorporation: "California, USA",
  taxStatus: "501(c)(3) tax-exempt nonprofit fully registered in the USA",
  historySummary:
    "Conceived in 2018 and formally founded and registered in California in 2021, the International Peace and Development Initiative (IPDI) began with a Nigerian couple and a few dedicated friends committed to studying how peaceful coexistence enables development to thrive. Today, IPDI advocates, mobilizes, and educates communities in the USA, Nigeria, and globally to stand with marginalized minorities across the Global South.",
  vision:
    "To be Ambassadors for peace and development in a world of conflict, particularly, to people and descent of the Global South.",
  mission:
    "International Peace and Development Initiative exists to advocate, facilitate, and/or assist a peaceful coexistence among individuals, societies, communities, and nations while encouraging development and developmental projects.",
  communitySubmissionInvitation:
    "International Peace and Development Initiative invites you to make a submission to us if you see a need in our community. Our Board will review your submission, determine if it meets with our Mission Statement and let you know whether it will be added as a specific mission project to receive funding.",
  goals: [
    "Advocacy for voiceless and marginalized communities irrespective of religion or ethnicity",
    "Education through workshops, seminars, conferences, and public awareness campaigns",
    "Entrepreneurship training and sustainable community development initiatives",
  ],
  accomplishments: [
    "Promoting inter-religious tolerance and peaceful coexistence",
    "Building cohesion among diverse ethnic groups and citizens across nations",
  ],
  diversityStatement:
    "International Peace and Development Initiative seeks to foster diversity and does not discriminate against any individual or permit discrimination by any member of its community against any individual on the basis of race, color, religion, national origin, sex, sexual orientation, age, or disability.",
  contact: {
    mailingAddress: "P.O. Box 1761, La Mirada, CA 90638-1761",
    officeAddress: "21221 S. Western Ave., Suite 110, Torrance, CA 90501",
    phone: "+1 (626)-365-3497",
    email: "interpeacedev@gmail.com",
    founderEmail: "chrisgankon@gmail.com",
    paypal: "interpeacedev@gmail.com",
    checksPayableTo: "International Peace and Development Initiative",
    socials: {
      instagram: "@IntlPeaceDev",
      facebook: "Intl Peace Dev",
      youtube: "IPDI Official",
      twitter: "@IntlPeaceDev",
    },
  },
  donationDisclosure:
    "International Peace and Development Initiative is a tax-exempt nonprofit 501 (c)(3) corporation. All gifts and bequests are tax deductible, and all gifts and bequests are received with the understanding that our organization has complete discretion and control over the use of all donated funds. You may request that your gift be applied to any of our ongoing specific mission projects. We will make the utmost effort to apply your contribution as requested, but ultimately International Peace and Development Initiative has full control over all donations. Our specific mission projects are listed on our website. Any gift or bequest which does not ask to be applied to a specific mission project will be placed into general giving.",
};

export const founderProfile = {
  name: "Dr. Chris Enoch Anthony Gankon, Ph.D.",
  title: "Co-Founder, President & CEO",
  primaryPhoto: "/assets/about.png",
  secondaryPhoto: "/assets/team/chris-esther-gankon.jpg",
  website: "https://chrisgankon.com",
  email: "chrisgankon@gmail.com",
  summary:
    "Dr. Chris Gankon is an Assemblies of God pastor, educator, intercultural scholar, and public analyst dedicated to integrating theology and sociological principles to address ethnic, religious, and social conflicts across Nigeria and Africa.",
  biography: [
    "Chris holds a Bachelor of Arts (B.A.) in Public Relations and a Master of Theology (M.Th.) in African Christianity from Daystar University in Nairobi, Kenya — a Christian university committed to raising servant leaders for Africa and the world. He also served there as an Adjunct Lecturer.",
    "In 2011, he returned to his home country, Nigeria, where he taught full-time at a theological seminary, training pastors and missionaries for the Church in Nigeria and mentoring emerging leaders across diverse cultural contexts.",
    "In 2019, he completed a Master of Theology (Th.M.) from Fuller Theological Seminary in California, and subsequently pursued a Ph.D. in Intercultural Studies with a focus on Public and Political Missiology at the Cook School of Intercultural Studies, Biola University.",
    "In 2020, after years of separation, Chris brought his wife Esther and their three sons — Ebenezer, Rapha, and Shalom — to California after their community in Nigeria faced escalating danger from armed terrorist groups. Together, Chris and Esther founded the International Peace and Development Initiative to turn firsthand awareness into lasting advocacy, education, and peace solutions.",
  ],
  credentials: [
    {
      period: "Doctorate",
      institution: "Biola University — Cook School of Intercultural Studies",
      detail: "Ph.D. in Intercultural Studies (Public & Political Missiology)",
    },
    {
      period: "2019",
      institution: "Fuller Theological Seminary, California",
      detail: "Master of Theology (Th.M.)",
    },
    {
      period: "2011",
      institution: "Theological Seminary, Nigeria",
      detail: "Full-Time Lecturer training pastors and missionaries",
    },
    {
      period: "Earlier Training",
      institution: "Daystar University, Nairobi, Kenya",
      detail:
        "B.A. in Public Relations, M.Th. in African Christianity & Adjunct Lecturer",
    },
  ],
};

export const ipdiValues: IpdiValue[] = [
  {
    title: "Integrity & Trust",
    description:
      "We uphold transparent stewardship, honest leadership, and faithful accountability to donors, partners, and the communities we serve.",
  },
  {
    title: "Respect for Diversity",
    description:
      "We affirm the equal dignity of all ethnic and religious groups, fostering inclusion and mutual respect across cultural boundaries.",
  },
  {
    title: "Alleviating Human Suffering",
    description:
      "We respond with compassion and practical advocacy to ease hardship, protect vulnerable minorities, and restore hope.",
  },
  {
    title: "Novel Approaches to Coexistence",
    description:
      "We develop creative, research-grounded strategies for conflict prevention, mediation, and sustainable community development.",
  },
  {
    title: "Accountability & Independence",
    description:
      "We remain independent of partisan interests, holding institutions and leadership to consistent ethical and constitutional standards.",
  },
  {
    title: "Community Interaction for Peace",
    description:
      "We initiate intentional dialogue among diverse peoples that translates understanding into durable peaceful coexistence.",
  },
];

export const focusCountries: FocusCountry[] = [
  {
    name: "Nigeria",
    region: "West Africa",
    status: "Active Flagship",
    image: "/assets/blog/nigeria-national-assembly.jpg",
    summary:
      "IPDI's primary hub of advocacy, grassroots outreach, interfaith dialogue, and public policy engagement — working toward durable peace and development across all six geopolitical zones.",
    focusAreas: [
      "Training 500–1,000 peace facilitators to promote peaceful coexistence nationwide",
      "Village humanitarian food relief outreach (modeled on our Christmas 2021 outreach)",
      "Interethnic & interreligious conflict prevention and civilian protection advocacy",
      "Youth civic education, diaspora mobilization & credible democratic governance",
    ],
  },
  {
    name: "Kenya",
    region: "East Africa",
    status: "Expanding Presence",
    moreInfoComingSoon: true,
    summary:
      "Building on deep academic and leadership relationships rooted in Nairobi, IPDI is expanding partnerships in education, reconciliation, and youth leadership across East Africa.",
    focusAreas: [
      "Higher-education & faith-community leadership partnerships",
      "Cross-cultural peace dialogue and facilitator exchanges",
    ],
  },
  {
    name: "South Africa",
    region: "Southern Africa",
    status: "Expanding Presence",
    moreInfoComingSoon: true,
    summary:
      "Developing collaborative ties with civil society and reconciliation advocates focused on community cohesion, social justice, and inclusive development.",
    focusAreas: [
      "Civic dialogue & community reconciliation networks",
      "Peacebuilding knowledge sharing across Southern Africa",
    ],
  },
  {
    name: "Egypt",
    region: "North Africa",
    status: "Expanding Presence",
    moreInfoComingSoon: true,
    summary:
      "Exploring strategic interfaith dialogue, minority protection awareness, and regional peacebuilding partnerships connecting North and Sub-Saharan Africa.",
    focusAreas: [
      "Interfaith coexistence & regional peace initiatives",
      "Academic and humanitarian partnership exploration",
    ],
  },
  {
    name: "Democratic Republic of the Congo",
    region: "Central Africa",
    status: "Expanding Presence",
    moreInfoComingSoon: true,
    summary:
      "Advocating for humanitarian solidarity, trauma recovery, and community-led peacebuilding for vulnerable populations impacted by prolonged conflict.",
    focusAreas: [
      "Conflict resolution awareness & humanitarian advocacy",
      "Grassroots community resilience partnerships",
    ],
  },
  {
    name: "United States",
    region: "North America · Global HQ",
    status: "Global HQ & Diaspora",
    summary:
      "Home to IPDI's 501(c)(3) headquarters in Southern California (La Mirada & Torrance), uniting Africa and the United States through diplomatic advocacy, education, donor stewardship, and diaspora mobilization.",
    focusAreas: [
      "US 501(c)(3) governance, fundraising & donor stewardship",
      "Seminars, conferences & Africa–US peace awareness campaigns",
      "Nigerian & African diaspora engagement and Ambassador network",
    ],
  },
];

export const fundingProjects: FundingProject[] = [
  {
    id: "peace-facilitators",
    badge: "Flagship Campaign",
    title: "Nigeria Peace Facilitators Training Initiative",
    goalLabel: "$6,000,000 USD Goal",
    target: "500–1,000 Peace Facilitators",
    description:
      "We are raising support to train and equip between 500 and 1,000 facilitators across Nigeria who will lead grassroots awareness on peaceful coexistence, conflict resolution, and community development. The $6 million USD target supports intensive international training, including flying cohorts out of Nigeria to partner hubs in Africa or the United States.",
    highlights: [
      "Trains 500–1,000 community leaders across Nigeria",
      "Covers international travel, curriculum & seminar hosting in Africa or the USA",
      "Multiplies local peace education and conflict-prevention capacity",
    ],
  },
  {
    id: "food-relief",
    badge: "Humanitarian Example",
    title: "Village & Community Food Relief Outreach",
    goalLabel: "Ongoing Relief Fund",
    target: "Vulnerable Rural Households",
    description:
      "Modeled on our Christmas 2021 outreach — where IPDI distributed food supplies to families across two Nigerian villages — this fund delivers direct seasonal and emergency relief to underserved and displaced households facing hardship and insecurity.",
    highlights: [
      "Inspired by our Christmas 2021 food distribution in two Nigerian villages",
      "Provides essential staple food packages to vulnerable families",
      "Strengthens trust, dignity, and hope inside affected communities",
    ],
  },
  {
    id: "community-projects",
    badge: "Board-Reviewed",
    title: "Community-Submitted Mission Projects",
    goalLabel: "Project-Designated Giving",
    target: "Verified Local Needs",
    description:
      "Citizens, community leaders, and partner organizations are invited to submit local needs they observe. Each submission is reviewed by IPDI's Board of Directors to confirm alignment with our Mission Statement before being approved for funding.",
    highlights: [
      "Open submission process reviewed by the IPDI Board",
      "Aligned with peaceful coexistence and community development",
      "Donors may designate gifts toward approved mission projects",
    ],
  },
];

export const boardOfDirectors: TeamMember[] = [
  {
    name: "Dr. Chris Gankon",
    role: "President / CEO & Co-Founder",
    location: "California, USA",
    photo: "/assets/team/chris-gankon-board.jpg",
    website: "https://chrisgankon.com",
    bio: "Chris Gankon is the President/CEO and Co-Founder of the International Peace and Development Initiative, focused on peace and development advocacy for the Global South (Africa, Asia, and Latin America), beginning with Nigeria. An Assemblies of God pastor, educator, and intercultural scholar (B.A. & M.Th., Daystar University; Th.M., Fuller Seminary; Ph.D., Biola University), he believes peace is synonymous with development — and there is no development without peace. Chris has been married to Esther for over 25 years, and they are blessed with three sons: Ebenezer, Rapha, and Shalom.",
  },
  {
    name: "Chase Andre",
    role: "Secretary, Board of Directors",
    location: "Los Angeles, USA",
    photo: "/assets/team/chase-andre.jpg",
    bio: "Chase Andre serves as Secretary of the organization. He teaches rhetoric and intercultural communication classes for the Biola University Department of Communication Studies and holds a master's degree in intercultural studies from Fuller Theological Seminary. Chase lives in Los Angeles with his wife and two young children and is an active member of New Life Community Church in Lincoln Heights.",
  },
  {
    name: "Dr. Mihretu P. Guta",
    role: "Board of Directors",
    location: "California, USA",
    photo: "/assets/team/mihretu-guta.jpg",
    bio: "Dr. Mihretu P. Guta serves on the Board of Directors of the International Peace and Development Initiative. He completed his Ph.D. in Philosophy at Durham University, UK, and worked as a Postdoctoral Research Fellow within the Durham Emergence Project (funded by the John Templeton Foundation). He teaches philosophy at Biola University and Azusa Pacific University and is affiliated with the Philosophy Department at Addis Ababa University in Ethiopia. He is deeply passionate about peacebuilding in Africa and the USA.",
  },
];

export const diasporaTeam: TeamMember[] = [
  {
    name: "Chris & Esther Gankon",
    role: "Founders · Peace & Development Advocacy",
    location: "United States",
    photo: "/assets/team/chris-esther-gankon.jpg",
    website: "https://chrisgankon.com",
    bio: "Chris and Esther Gankon are the founders of the International Peace and Development Initiative, serving the Global South beginning with Nigeria. Having lectured in universities in Kenya and Nigeria and experienced displacement firsthand before resettling in California with their three sons, they champion intercultural understanding, civic accountability, and resilient communities.",
  },
  {
    name: "Dr. Godwin Adejo",
    role: "Professor, Researcher & Author",
    location: "United Kingdom",
    photo: "/assets/team/godwin-adejo.jpg",
    bio: "A professor and researcher who has lectured in several universities in Nigeria and worked with international organizations. An author of many publications, businessman, and innovator, Godwin is committed to nurturing youthful talents, uplifting communities, advancing hope for the destitute, and establishing equity.",
  },
  {
    name: "Tunji Olasunkanmi",
    role: "Transformational Leadership Trainer & Author",
    location: "Canada",
    photo: "/assets/team/tunji-olasunkanmi.jpg",
    bio: "A Canada-based Nigerian passionate about transformational leadership in every area of human endeavor. Having served in multiple countries training men and women to live meaningful lives, Tunji is a published author pursuing doctoral leadership studies and laboring with likeminded advocates for the socioeconomic and political emancipation of Nigeria.",
  },
  {
    name: "John Pofi",
    role: "Board Member, CNCT · Founder & CEO, John Pofi Foundation",
    location: "Nigeria / Diaspora",
    photo: "/assets/team/john-pofi.jpg",
    bio: "Founder and CEO of the John Pofi Foundation Mobile Library Project in Nigeria, envisioning a peaceful, loving, and caring society built through holistic, sustainable developmental programmes that enhance livelihoods and bring social services across Nigeria's six geopolitical zones.",
  },
  {
    name: "Isaac NwaChukwu, CPA, MBA",
    role: "Retired Principal Tax Auditor, CPA & Real Estate Broker",
    location: "United States",
    photo: "/assets/team/isaac-nwachukwu.jpg",
    bio: "A retired Principal Tax Auditor, Tax Compliance Officer, and Certified Public Accountant with a B.S. in Accounting and an MBA. An entrepreneur, investor, and real estate broker associate, Isaac is committed to advancing spiritual and economic empowerment. He lives in the United States with his family.",
  },
];
