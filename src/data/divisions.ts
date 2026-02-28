export interface Division {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  spotifyUrl?: string;
  appleUrl?: string;
  youtubeUrl?: string;
  rssUrl?: string;
  color: string;
  image: string;
  websiteUrl: string;
}

export interface Episode {
  id: string;
  divisionSlug: string;
  title: string;
  excerpt: string;
  publishDate: string;
  duration: string;
  thumbnail?: string;
  audioUrl?: string;
  embedType?: "spotify" | "youtube" | "rss";
  embedId?: string;
}

export const divisions: Division[] = [
  {
    id: "1",
    slug: "architecture",
    name: "Architecture Podcast",
    shortName: "Architecture",
    description: "Professional architectural design strategy, planning frameworks, compliance pathways, and built-environment innovation.",
    longDescription: "An authoritative voice for architectural professionals across Australia. We explore design strategy, planning frameworks, compliance pathways, and the forces reshaping the built environment.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-architecture-CslnAHUE.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "2",
    slug: "surveying",
    name: "Surveying Podcast",
    shortName: "Surveying",
    description: "Site measurement, boundary intelligence, compliance standards, and development precision.",
    longDescription: "Precision and intelligence at the boundary of every project. The Surveying Podcast covers site measurement, boundary law, compliance standards, and the technical precision that underpins development.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-surveying-C_mLGpJj.jpg",
    websiteUrl: "https://www.vigsprojectmanagement.com.au/",
  },
  {
    id: "3",
    slug: "civils",
    name: "Civils Podcast",
    shortName: "Civils",
    description: "Earthmoving, excavation, infrastructure preparation, and large-scale site execution.",
    longDescription: "Where the ground is shaped and infrastructure begins. The Civils Podcast covers earthmoving, excavation, site preparation, and the large-scale civil execution that makes projects possible.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-civils-pMjVVtdg.jpg",
    websiteUrl: "https://www.southcoastremedial.com.au/",
  },
  {
    id: "4",
    slug: "plumbing",
    name: "Plumbing Podcast",
    shortName: "Plumbing",
    description: "Professional plumbing services, compliance regulations, installations, and infrastructure continuity.",
    longDescription: "The backbone of every structure. The Plumbing Podcast explores professional plumbing services, compliance regulations, installation best practices, and infrastructure continuity across residential and commercial projects.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-plumbing-BhBRffOZ.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "5",
    slug: "concreting",
    name: "Concreting Podcast",
    shortName: "Concreting",
    description: "Concrete pouring, finishing standards, durability performance, and structural execution.",
    longDescription: "The foundation of permanent infrastructure. The Concreting Podcast covers pouring techniques, finishing standards, mix design, durability performance, and the structural execution that defines lasting assets.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-concrete-S_Y5Uvu4.jpg",
    websiteUrl: "https://www.southcoastconcreting.com.au/",
  },
  {
    id: "6",
    slug: "electrical",
    name: "Electrical Podcast",
    shortName: "Electrical",
    description: "Licensed electrical installations, Level 2 compliance, systems integration, and infrastructure safety.",
    longDescription: "Powering the built environment safely and compliantly. The Electrical Podcast covers licensed installations, Level 2 service provider compliance, systems integration, and infrastructure safety across all sectors.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-electrical-CxAA9wcY.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "7",
    slug: "roofing",
    name: "Roofing Podcast",
    shortName: "Roofing",
    description: "Roof installations, remediation, waterproofing systems, and asset lifecycle protection.",
    longDescription: "Above every structure, protecting what's below. The Roofing Podcast explores installation systems, remediation strategies, waterproofing technology, and the long-term asset lifecycle decisions that matter most.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-roofing-DXDL2gAW.jpg",
    websiteUrl: "https://www.primelineroofing.com.au/",
  },
  {
    id: "8",
    slug: "traffic-control",
    name: "Traffic Control Podcast",
    shortName: "Traffic Control",
    description: "Traffic management planning, safety systems, regulatory compliance, and live-site coordination.",
    longDescription: "Managing movement, protecting lives. The Traffic Control Podcast covers traffic management planning, safety systems, regulatory compliance, and the real-time coordination challenges of live construction sites.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-traffic-control-D2_EBTiM.png",
    websiteUrl: "https://www.vigsprojectmanagement.com.au/",
  },
  {
    id: "9",
    slug: "residential-development",
    name: "Residential Development Podcast",
    shortName: "Residential",
    description: "Modern residential construction, development strategy, capital deployment, and delivery.",
    longDescription: "Where residential vision meets execution excellence. The Residential Development Podcast covers construction methodology, development strategy, capital deployment, and end-to-end project delivery in the residential sector.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-residential-CnE3bnvQ.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "10",
    slug: "commercial-development",
    name: "Commercial Development Podcast",
    shortName: "Commercial",
    description: "Commercial property development, planning approvals, project structuring, and asset growth.",
    longDescription: "The strategic voice of commercial property. The Commercial Development Podcast covers development feasibility, planning approvals, project structuring, capital strategy, and asset growth across commercial real estate.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-commercial-CfHxqDeq.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "11",
    slug: "strata-remedial",
    name: "Strata Remedial Podcast",
    shortName: "Strata Remedial",
    description: "Building remediation, structural defect correction, and long-term asset protection.",
    longDescription: "Correcting what time, construction defects, and neglect have compromised. The Strata Remedial Podcast covers building remediation, structural defect assessment and correction, and the systems that protect long-term strata assets.",
    color: "gold",
    image: "https://www.vigs.com.au/assets/division-remedial-BTu5JJTQ.jpg",
    websiteUrl: "https://www.vigs.com.au/divisions",
  },
  {
    id: "12",
    slug: "advisory-legal",
    name: "Advisory / Legal Podcast",
    shortName: "Advisory / Legal",
    description: "Professional advisory, compliance strategy, risk management, and legal frameworks within infrastructure projects.",
    longDescription: "Where infrastructure meets professional obligation. The Advisory & Legal Podcast covers compliance strategy, risk frameworks, contractual structures, and the legal intelligence that underpins every infrastructure project.",
    color: "gold",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
    websiteUrl: "https://celaw.com.au/",
  },
];

// Mock episodes for demo purposes
export const mockEpisodes: Episode[] = [
  {
    id: "ep-001",
    divisionSlug: "architecture",
    title: "The Future of Planning Compliance in High-Density Development",
    excerpt: "Senior architects discuss the evolving compliance landscape and how built-environment innovation is reshaping urban density.",
    publishDate: "2025-01-15",
    duration: "48:22",
  },
  {
    id: "ep-002",
    divisionSlug: "civils",
    title: "Large-Scale Excavation: Managing Risk on Complex Sites",
    excerpt: "A deep dive into risk management frameworks for major civil excavation projects in urban environments.",
    publishDate: "2025-01-12",
    duration: "52:10",
  },
  {
    id: "ep-003",
    divisionSlug: "electrical",
    title: "Level 2 Accreditation: What Contractors Need to Know",
    excerpt: "Understanding the regulatory requirements, safety obligations, and business opportunities in Level 2 electrical services.",
    publishDate: "2025-01-10",
    duration: "44:55",
  },
  {
    id: "ep-004",
    divisionSlug: "commercial-development",
    title: "Structuring Commercial Development Finance in 2025",
    excerpt: "Capital strategy, lender expectations, and feasibility modelling for commercial property developers.",
    publishDate: "2025-01-08",
    duration: "56:30",
  },
  {
    id: "ep-005",
    divisionSlug: "roofing",
    title: "Waterproofing Systems: Balancing Cost, Performance & Compliance",
    excerpt: "Industry leaders examine specification decisions, warranty obligations, and long-term performance expectations.",
    publishDate: "2025-01-05",
    duration: "41:18",
  },
  {
    id: "ep-006",
    divisionSlug: "advisory-legal",
    title: "Construction Contract Risk: Where Projects Go Wrong",
    excerpt: "Legal professionals dissect the most common contractual failure points and how to protect your business.",
    publishDate: "2025-01-03",
    duration: "59:40",
  },
  {
    id: "ep-007",
    divisionSlug: "surveying",
    title: "Boundary Disputes and Development Precision",
    excerpt: "How accurate surveying protects development timelines and prevents costly legal disputes.",
    publishDate: "2024-12-30",
    duration: "38:15",
  },
  {
    id: "ep-008",
    divisionSlug: "strata-remedial",
    title: "Defect Liability Periods: A Remedial Contractor's Perspective",
    excerpt: "Navigating defect claims, scope of works, and the complex stakeholder landscape of strata remediation.",
    publishDate: "2024-12-28",
    duration: "46:50",
  },
];

export const getDivisionBySlug = (slug: string): Division | undefined =>
  divisions.find((d) => d.slug === slug);

export const getEpisodesByDivision = (slug: string): Episode[] =>
  mockEpisodes.filter((e) => e.divisionSlug === slug);
