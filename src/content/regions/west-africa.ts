import type { RegionalSite } from "@/lib/types";

/**
 * West Africa (Nigeria edition), from the client's event brief.
 * Starter content: once saved in Dashboard → Event websites, the database copy is used.
 */
export const westAfrica: RegionalSite = {
  slug: "west-africa",
  published: true,
  edition: "Nigeria",
  strapline: "Re-engineering Africa's Financial Infrastructure for an AI-Driven Threat Landscape",
  heroImages: ["/backgrounds/soc-video-wall.webp"],
  logo: "/brand/logo-nigeria-light.webp",
  tileLogo: "/brand/logo-nigeria.webp",

  overviewTitle: "Event Overview",
  overviewImage: "/gallery/event-10.webp",
  overviewParagraphs: [
    "Nigeria's financial infrastructure is entering a defining era of cyber risk and regulatory accountability. As Africa's largest real-time digital payments hub — anchored by the NIBSS Instant Payment (NIP) rails, tier-1 commercial banks, rapidly scaling fintechs, and agent banking networks — the emergence of AI-powered threats, autonomous attack agents, deepfake social engineering, and emerging cryptographic risks is testing the security foundations of the nation's financial ecosystem.",
    "At the same time, the Central Bank of Nigeria (CBN) Guidelines for Handling Authorised Push Payment (APP) Fraud have fundamentally shifted financial liability onto banks, fintechs, and Other Financial Institutions (OFIs). Under mandatory 48-hour victim reimbursement rules, 50/50 split-liability frameworks, and strict 30-minute inter-bank alert and Early Warning System (EWS) mandates, fraud prevention is no longer merely a customer-protection issue — it is a direct balance-sheet and board-level risk.",
    "As Nigeria advances toward its CBN Payments System Vision 2028, legacy banking cores and conventional rule-based cybersecurity frameworks must be re-engineered to withstand increasingly sophisticated, automated threats. The Africa Banking Cyber-AI & Resilience Summit (ABCARS) – Nigeria Edition convenes senior decision-makers from the Central Bank of Nigeria (CBN), NIBSS, Nigeria Data Protection Commission (NDPC), ngCERT, commercial banks, payment service banks (PSBs), fintechs, microfinance banks, insurance firms, capital markets, and AI innovators.",
    "Moving beyond traditional perimeter defense, ABCARS 2027 addresses AI-native fraud prevention, real-time Early Warning Systems (EWS), intelligent core banking modernization, quantum preparedness, BVN/NIN identity protection, and systemic operational resilience, equipping Nigeria's financial sector to eliminate liability exposure and future-proof its digital economy.",
  ],

  focusTitle: "Key Strategic Focus Areas of ABCARS 2027",
  focusAreas: [
    {
      title: "AI-Powered Cyber Threats, Deepfakes & Authorised Push Payment (APP) Fraud",
      text: "Understanding how generative AI, voice cloning, autonomous agents, and hyper-personalized social engineering are driving APP fraud, account takeovers, and sophisticated exploitation across Nigerian digital channels.",
    },
    {
      title: "Real-Time Early Warning Systems (EWS) & CBN APP Fraud Compliance",
      text: "Deploying AI-native behavioral analytics, automated suspicious-inflow freezes, and 30-minute inter-bank alert workflows to comply with CBN reimbursement mandates and eliminate 50%–100% institution liability.",
    },
    {
      title: "Re-engineering Core Banking and NIP-Connected Digital Architecture",
      text: "Modernizing legacy banking infrastructure, open banking APIs, cloud environments, and high-throughput NIBSS Instant Payment (NIP) switches through secure-by-design, AI-ready engineering.",
    },
    {
      title: "AI-Native Cyber Defence and Autonomous Security Operations",
      text: "Deploying AI-driven threat detection, predictive intelligence, and automated incident response (SOAR) to bridge cybersecurity talent gaps and outpace high-velocity attacks.",
    },
    {
      title: "Digital Banking, Mobile Money, POS & BVN/NIN Identity Protection",
      text: "Securing mobile banking apps, USSD channels, agent/POS terminals, and BVN/NIN-linked digital onboarding ecosystems against synthetic identity theft and credential compromise.",
    },
    {
      title: "Systemic Financial Cyber Risk and Operational Resilience",
      text: "Strengthening business continuity, disaster recovery, third-party vendor risk management, and interconnected payment switches against nationwide systemic disruption.",
    },
    {
      title: "Quantum Computing and Cryptographic Resilience",
      text: "Preparing Nigerian financial institutions for quantum threats through post-quantum cryptography (PQC), HSM upgrades, encryption migration, and cryptographic agility.",
    },
    {
      title: "AI Governance, NDPA Compliance and Board Accountability",
      text: "Establishing institutional AI assurance, Nigeria Data Protection Act (NDPA) compliance, and executive governance frameworks for managing emerging cyber-AI risks.",
    },
  ],
  focusClosingTitle: "Future-Proofing Financial Services and Digital Trust",
  focusClosingText:
    "Building adaptive, secure and intelligent financial ecosystems capable of continuously evolving alongside AI, emerging technologies and new threat vectors.",

  driversTitle: "Key Market Drivers",
  drivers: [
    {
      title: "Africa's Accelerating Digital Financial Economy",
      text: "Africa recorded over US$1.1 trillion in digital transactions during 2025, expanding financial connectivity while increasing exposure across digital ecosystems nationwide.",
    },
    {
      title: "Mandatory Bank Liability Under CBN APP Fraud Guidelines",
      text: "The Central Bank of Nigeria's Authorised Push Payment (APP) Fraud framework mandates victim refunds within 48 hours of concluded investigations (16 working days for inter-bank cases), imposing 50/50 split liability or up to 100% liability where institutions fail to maintain effective Early Warning Systems (EWS) and fraud controls.",
    },
    {
      title: "Unprecedented Real-Time Payment Scale in Nigeria",
      text: "Nigeria's NIBSS Instant Payment (NIP) platform processed over NGN 1.07 quadrillion across more than 11 billion transactions annually, alongside Africa's broader US$1.1 trillion digital transaction volume in 2025 — creating massive high-speed attack surfaces.",
    },
    {
      title: "Escalating Financial Sector Fraud Losses Centered in Lagos",
      text: "NIBSS fraud data recorded NGN 25.85 billion in financial industry fraud losses across 67,518 incidents in a single year, with Lagos State accounting for 63.43% of reported fraud volume and digital channels (mobile, web, and POS) serving as primary vectors.",
    },
    {
      title: "AI-Enabled Cybercrime Acceleration",
      text: "INTERPOL reports that AI enables 55% of cybercrime across Africa, accelerating automated phishing, deepfake impersonation, social engineering, and APP fraud schemes targeting bank customers.",
    },
    {
      title: "Rising Cyberattack Volumes Across African Organizations",
      text: "Mastercard Cyber Insights recorded 69,236 cyber events targeting African organizations in 2025, approximately one observed event every eight minutes continentwide, while attacks across Africa rose 421.4% between 2016 and 2025 (outpacing the 307.3% global average).",
    },
    {
      title: "Financial Services as a Priority Target",
      text: "Technology, public sector, and financial services accounted for 44% of observed African cyber activity, while financial sector events represented approximately 10% of global incidents across 162 countries alongside major 2026 attacks on US, UK, and European banks.",
    },
    {
      title: "Critical Cybersecurity Talent Deficit",
      text: "Africa faces an estimated 200,000 cybersecurity workforce shortfall, compounded in Nigeria by skilled-talent migration, making AI-automated detection and autonomous SOCs essential for local institutions.",
    },
    {
      title: "Expanding Digital Payments Horizon",
      text: "Africa's digital payments market is projected to reach US$1.5 trillion by 2030, driven heavily by Nigerian fintech innovation, open banking adoption, and real-time merchant payments.",
    },
  ],

  numbersTitle: "Event in Numbers",
  numbersImage: "/gallery/event-01.webp",
  numbers: [
    { value: "300+", label: "Attendees" },
    { value: "85%", label: "Decision Makers" },
    { value: "35+", label: "Local and International Speakers" },
    { value: "13+", label: "Keynotes and Presentations" },
    { value: "9+", label: "High Level Panel Sessions" },
    { value: "25+", label: "Sponsors and Exhibitors" },
    { value: "20+", label: "Media Partners" },
  ],

  expectTitle: "What to Expect",
  expect: [
    "1-Day cutting-edge conference program",
    "1-Day exhibition of the latest technologies and solutions",
    "Interactive discussions and debates",
    "Case studies showcase",
    "Ample networking opportunities for informal exchange of developments, ideas and building relationships",
  ],

  attendTitle: "Who Should Attend?",
  attendImage: "/gallery/event-02.webp",
  attendOrganisations: [
    "Financial regulators",
    "Central banks",
    "National payment switches",
    "National cybersecurity agencies",
    "Commercial banks",
    "Digital banks",
    "Fintechs",
    "Investment and pension institutions",
    "Payment service providers",
    "Insurance companies",
    "Microfinance institutions",
    "Capital markets",
  ],
  attendDesignations: [
    "CEOs",
    "Managing Directors",
    "Executive Directors",
    "VP Cybersecurity",
    "Chief Information Security Officers",
    "Chief AI Officers",
    "Chief Information Officers",
    "Chief Technology Officers",
    "Chief Digital Officers",
    "Chief Risk Officers",
    "Chief Operating Officers",
    "Chief Technology Risk Officers",
    "Chief AI and Data Officers",
    "Director & Heads of Digital Transformation",
    "Director & Heads of Risk and Compliance",
    "Director & Heads of Cyber Resilience",
    "Director & Heads of Data Governance",
    "Director & Heads of Crisis / Incident Management",
    "Heads of Digital Banking",
    "Heads of Cybersecurity",
    "Heads of Information Security",
    "Heads of Fraud and Financial Crime",
    "Heads of Payments and Transaction Banking",
    "Heads of Enterprise Architecture",
    "Heads of IT Infrastructure",
    "Heads of Business Continuity and Operational Resilience",
  ],

  pastTitle: "Past Events on AI",
  pastEventName: "1st AI Forum Nigeria",
  // TODO(client): the brief leaves "Pictures" empty; these are photos from the existing gallery.
  pastImages: [
    "/gallery/event-01.webp",
    "/gallery/event-05.webp",
    "/gallery/event-07.webp",
    "/gallery/event-09.webp",
    "/gallery/event-11.webp",
    "/gallery/event-16.webp",
  ],
  pastVideos: ["heEN8dzOpMY", "VpMSv1F0D1o", "As81mBeGjS8", "jj2lKqmJ-Kk"],

  topicsTitle: "Key Topics and Themes",
  topics: [
    "Complying with CBN Authorized Push Payment (APP) Fraud Guidelines: Building Real-Time Early Warning Systems (EWS) to Eliminate Bank Liability",
    "Understanding AI-Powered Cyberattacks, Deepfakes, and Intelligent Threat Actors Targeting Nigerian Financial Institutions",
    "Re-engineering Legacy Banking Infrastructure and NIP-Connected APIs for Secure, Adaptive, and AI-Ready Ecosystems",
    "Building AI-Native Security Operations Centres (SOCs) and Autonomous Cyber Defence to Detect and Freeze Fraudulent Inflows in Under 30 Minutes",
    "Quantum Computing, Post-Quantum Cryptography, and the Future of Financial Encryption, HSMs, and Data Protection",
    "Securing Digital Banking, Mobile Apps, USSD, Agent/POS Networks, and Nigeria's Expanding Fintech Ecosystem",
    "Combating AI-Enabled Fraud, Voice Cloning, BVN/NIN Identity Theft, and Financial Social Engineering Across Digital Channels",
    "Strengthening Operational Resilience, Third-Party Vendor Risk, and Systemic Dependencies Across Interconnected Payment Switches",
    "AI Governance, NDPA Regulatory Compliance, and Board Accountability for Emerging Cyber-AI Risks",
    "Zero Trust, API Security, Cloud Architecture, and Secure-by-Design Engineering for Open Banking in Nigeria",
  ],

  sponsorTitle: "Who Should Sponsor?",
  sponsorIntro:
    "ABCARS 2027 – Nigeria offers a highly targeted commercial platform for companies supplying the technologies, infrastructure, intelligence, solutions and professional services required to protect and future-proof financial services.",
  sponsorCategories: [
    {
      title: "Cybersecurity and Cyber Defence Solutions",
      items: [
        "Cybersecurity software and platforms",
        "Endpoint detection and response (EDR)",
        "Extended detection and response (XDR)",
        "Security information and event management (SIEM)",
        "Security orchestration, automation and response (SOAR)",
        "Managed detection and response (MDR)",
        "Managed security service providers (MSSPs)",
        "Threat intelligence platforms",
        "Vulnerability management",
        "Penetration testing and ethical hacking",
        "Digital forensics and incident response",
        "Cybersecurity consulting",
      ],
    },
    {
      title: "AI Security and Artificial Intelligence Providers",
      items: [
        "Enterprise AI platforms",
        "AI security platforms",
        "AI governance and risk management solutions",
        "AI threat detection",
        "AI-powered SOC solutions",
        "Agentic AI security",
        "AI red-teaming and testing",
        "AI model security",
        "AI infrastructure providers",
        "Machine learning security",
        "AI automation and orchestration",
      ],
    },
    {
      title: "Banking Technology and Core Financial Infrastructure",
      items: [
        "Core banking platforms",
        "Banking software providers",
        "Digital banking platforms",
        "Banking-as-a-Service (BaaS)",
        "Cloud-native banking platforms",
        "Banking transformation and modernisation providers",
        "Financial technology infrastructure",
        "Enterprise architecture solutions",
        "Banking integration and middleware providers",
        "API management platforms",
      ],
    },
    {
      title: "Cloud, Data Centre and Infrastructure Providers",
      items: [
        "Cloud service providers",
        "Hyperscale cloud providers",
        "Data centre operators",
        "Colocation providers",
        "Infrastructure-as-a-Service providers",
        "Private cloud infrastructure",
        "Hybrid cloud providers",
        "Edge computing providers",
        "Data storage and backup solutions",
        "Disaster recovery infrastructure",
        "High-performance computing",
      ],
    },
    {
      title: "Digital Identity, Authentication and Access Security",
      items: [
        "Digital identity platforms",
        "Identity and access management (IAM)",
        "Privileged access management (PAM)",
        "Customer identity and access management (CIAM)",
        "Biometrics",
        "Multi-factor authentication (MFA)",
        "Passwordless authentication",
        "Identity verification",
        "Digital onboarding",
        "Identity fraud prevention",
      ],
    },
    {
      title: "Payments, Fraud Prevention and Financial Crime Technology",
      items: [
        "Payment processors & Payment gateways",
        "Card processing technology",
        "Instant payment infrastructure",
        "Mobile money platforms",
        "Fraud detection and prevention",
        "Anti-money laundering technology",
        "Financial crime intelligence",
        "Scam prevention technology",
      ],
    },
    {
      title: "Encryption, Quantum Security and Data Protection",
      items: [
        "Encryption technologies",
        "Post-quantum cryptography providers",
        "Cryptographic key management",
        "Hardware security modules (HSM)",
        "Data loss prevention",
        "Data privacy platforms",
        "Confidential computing",
        "Data security platforms",
        "Digital trust technologies",
      ],
    },
    {
      title: "Network, Telecommunications and Connectivity",
      items: [
        "Telecommunications operators",
        "Enterprise networking",
        "Network security",
        "Secure connectivity providers",
        "Software-defined networking",
        "Network access control",
        "Zero trust network solutions",
        "DDoS protection",
        "Secure WAN and SD-WAN",
        "5G infrastructure",
      ],
    },
    {
      title: "Governance, Risk, Compliance and Advisory",
      items: [
        "Cybersecurity consulting firms",
        "Technology risk advisory",
        "AI governance consultants",
        "Regulatory compliance providers",
        "GRC platforms",
        "Audit and assurance firms",
        "Cyber risk quantification",
        "Business continuity consultants",
        "Operational resilience advisory",
        "Digital transformation consulting",
        "Strategy and management consulting",
      ],
    },
    {
      title: "Cyber Insurance and Financial Risk",
      items: [
        "Cyber insurance providers",
        "Insurance brokers",
        "Risk underwriting",
        "Digital risk assessment",
        "Financial risk management",
        "Cyber risk modelling",
        "Business continuity insurance",
        "Incident response insurance services",
      ],
    },
    {
      title: "Fintech and Digital Financial Ecosystem",
      items: [
        "Open banking platforms",
        "Financial APIs",
        "Wealth technology providers",
        "Insurtech",
        "Regtech",
        "Financial data platforms",
      ],
    },
  ],

  reasonsTitle: "Top Reasons to Get Involved",
  reasons: [
    {
      title: "Access Nigeria's Financial Services Decision-Makers",
      text: "Engage directly with senior banking executives, CISOs, CIOs, CTOs, CROs, Heads of Fraud, and regulators responsible for critical infrastructure and EWS investments.",
    },
    {
      title: "Establish Leadership in an Emerging Market Category",
      text: "Position your brand at the forefront of Nigeria's urgent Cyber-AI, APP fraud defense, and financial resilience conversation.",
    },
    {
      title: "Showcase Next-Generation Technologies and Solutions",
      text: "Demonstrate solutions addressing AI-enabled social engineering, real-time fraud freezing, infrastructure vulnerabilities, and evolving financial cyber risks.",
    },
    {
      title: "Generate High-Value Commercial Opportunities",
      text: "Generate qualified leads among Nigerian tier-1 banks, PSBs, fintechs, insurers, and payment switches actively investing to mitigate CBN liability exposure.",
    },
    {
      title: "Build Strategic Partnerships Across the Ecosystem",
      text: "Build strategic partnerships with financial institutions, regulators, technology leaders, and ecosystem stakeholders shaping Nigeria's digital financial future.",
    },
    {
      title: "Influence the Future of Financial Cyber Resilience",
      text: "Influence industry priorities through thought leadership, practical demonstrations, research, executive dialogue, and collaborative resilience initiatives.",
    },
  ],

  contactTitle: "Contact Us",
  contactIntro: "For Speaking and Partnership Inquiries",

  seoTitle: "Africa Banking Cyber-AI & Resilience Summit Nigeria 2027 | Lagos, 20–21 July",
  seoDescription:
    "ABCARS 2027 – Nigeria Edition, Lagos, 20–21 July 2027: banks, regulators, fintechs and AI innovators on AI-driven fraud, CBN APP fraud compliance, SOCs and cyber resilience.",
};
