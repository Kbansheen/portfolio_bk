export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const profile = {
  name: "Bansheen Kaur",
  location: "Gurugram, India",
  email: "banshofficial123@gmail.com",
  role: "AI Knowledge Manager at MyOperator",
  intro:
    "I build AI systems that help support teams find reliable answers. My research explores how cloud access should change as user behaviour evolves.",
  github: "https://github.com/Kbansheen",
  linkedin: "https://www.linkedin.com/in/bansheen-kaur-a8120b227/",
  resume: basePath + "/Bansheen-Kaur.pdf",
  about: [
    "At Amazon, I worked on how Alexa services handle configuration changes. At MyOperator, I work on a different kind of reliability. When a support agent asks a question, the answer depends on which documents are current and what happens when a chatbot gets something wrong.",
    "My M.Tech research starts with a related question. When new evidence arrives, should a system change an earlier decision? I study how cloud services can reassess trust after sign-in. I want to build systems that respond to new information and make their decisions easier to understand.",
  ],
};
export const metrics = [
  {
    value: 77,
    approx: true,
    label: "Knowledge redundancy removed",
    source: "MyOperator",
  },
  { value: 91.76, label: "Chatbot validation rate", source: "MyOperator" },
  {
    value: 50,
    label: "Shorter mean time to detect",
    source: "90-day cloud simulation",
  },
];
export const experience = [
  {
    org: "MyOperator",
    role: "AI Knowledge Manager",
    date: "Aug 2025 – Present",
    location: "Noida, India",
    summary:
      "I manage the knowledge system behind support and operations, from taxonomy and editorial review to AI agents and chatbot monitoring.",
    detail:
      "Working with subject experts, I reorganised content and removed approximately 77% of knowledge redundancy. Automated alerts flag failed chatbot queries for review. The bot validation rate reached 91.76%. I’m also designing ticket workflows that combine language models and rules across Zoho CRM and Desk.",
    stack: "Knowledge governance · RAG · Zoho · n8n · REST APIs",
  },
  {
    org: "Amazon",
    role: "SDE Intern · Alexa Skills Developer Tech",
    date: "Jan – Jun 2025",
    location: "Pune, India",
    summary:
      "I moved hard-coded endpoint settings into managed configuration across the Alexa skill build lifecycle.",
    detail:
      "I investigated deployment failures and API resolution issues that could delay releases. Moving settings out of code made configuration more consistent across distributed services.",
    stack: "API integration · Configuration management · Distributed services",
  },
  {
    org: "Fortis Memorial Research Institute",
    role: "IT Service Management & Software Development Intern",
    date: "Jul – Aug 2023",
    location: "Gurugram, India",
    summary:
      "I configured ServiceDesk Plus and built a web portal for submitting and tracking IT requests.",
    detail:
      "The portal connected an HTML and JavaScript interface to PHP and MySQL so submitted requests could be displayed as they arrived.",
    stack: "ManageEngine · JavaScript · PHP · MySQL",
    repo: profile.github + "/fmrii-website",
  },
];
export const papers = [
  {
    title:
      "Retrieval-Augmented Generation With Semantic Search: Document Retrieval System",
    authors: [
      "Bansheen Kaur",
      "Deepanshu",
      "Ashima Narang",
      "Priyanka Vashisht",
    ],
    venue: "AIP Conference Proceedings",
    publisher: "AIP Publishing",
    year: 2026,
    doi: "10.1063/5.0327593",
    summary:
      "How can a reader ask a question in their own words and find relevant passages in a PDF? This work connects semantic search with answer generation grounded in retrieved text.",
    keywords: "Information retrieval · Semantic search · RAG",
    pages: "Article 020016",
  },
  {
    title:
      "Integrating Artificial Intelligence and Zero Trust Principles in Cloud Forensics and Incident Response: A Comprehensive Review",
    authors: ["Bansheen Kaur", "Swati Gupta"],
    venue:
      "2025 2nd International Conference on Intelligent Systems for Cybersecurity (ISCS)",
    publisher: "IEEE",
    year: 2025,
    doi: "10.1109/ISCS69371.2025.11386291",
    summary:
      "A review of how continuous verification and AI-assisted analysis can help investigators interpret cloud activity and respond to incidents.",
    keywords: "Zero Trust · Cloud forensics · Incident response",
    pages: "pp. 1–6",
  },
];
export type Project = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  challenge: string;
  result: string;
  flow: string[];
  stack: string[];
  repo?: string;
  paper?: number;
  image?: string;
  alt?: string;
};
export const projects: Project[] = [
  {
    slug: "zero-trust",
    category: "M.Tech dissertation · In progress",
    title: "Dynamic trust re-evaluation for cloud access",
    summary:
      "A Zero Trust framework that reassesses access after every cloud event. In simulation, mean detection time fell from 11.4 to 5.7 hours.",
    problem:
      "A valid login says little about what happens later in a session. I wanted to understand whether reassessing trust after each action could reveal unusual behaviour sooner.",
    approach:
      "I represented AWS CloudTrail events with 538 features and used Isolation Forest to score anomalies. Each event can lower a trust score or help it recover. The framework maps the updated score to actions such as additional verification, read-only access or quarantine.",
    challenge:
      "The model had to process events quickly enough to update the monitoring dashboard as activity unfolded. Isolation Forest delivered median inference of 2.7 ms per event. I tracked score changes over time to inspect how the model reacted to individual scenarios.",
    result:
      "Across 165,000+ events and eight MITRE ATT&CK insider-threat scenarios in a 90-day simulation, session-level AUC rose from 0.65 to 0.83. Mean time to detect fell by 50%, from 11.4 to 5.7 hours. These figures describe the simulation. The related IEEE review covers the research background.",
    flow: [
      "CloudTrail events",
      "538 features",
      "Isolation Forest",
      "Trust decay or recovery",
      "Access decision",
    ],
    stack: ["Python", "AWS CloudTrail", "Isolation Forest", "MITRE ATT&CK"],
    repo: "AI-Cloud-Forensics-Zero-Trust",
    paper: 1,
    image: basePath + "/fig_mttd.png",
    alt: "Simulation results comparing detection times by scenario for static and continuous trust evaluation.",
  },
  {
    slug: "pdf-analyser",
    category: "Applied AI · Document retrieval",
    title: "RAG-powered PDF analyser",
    summary:
      "A conversational search tool that retrieves passages by meaning and streams an answer beside the source document.",
    problem:
      "A reader may know what they want to ask without knowing which words the document uses. Keyword matching can miss the relevant passage.",
    approach:
      "I built a web application that divides a PDF into semantic chunks, retrieves the most relevant text and passes it to a language model through LangChain. The interface places the conversation next to the document.",
    challenge:
      "Waiting for a full response interrupted the reading experience. I streamed the answer from the server as it was generated and used reader feedback to refine retrieval.",
    result:
      "Readers can upload a document, ask follow-up questions and compare the response with the original PDF in one view. The associated paper describes the retrieval system.",
    flow: [
      "PDF upload",
      "Semantic chunks",
      "Vector search",
      "Grounded prompt",
      "Streamed answer",
    ],
    stack: [
      "Python",
      "LangChain",
      "TypeScript",
      "SvelteKit",
      "Semantic search",
    ],
    repo: "rag-semantic-search-document-retrieval",
    paper: 0,
    image: basePath + "/chat-interface.png",
    alt: "PDF analyser showing an answer in the chat pane beside the original document.",
  },
  {
    slug: "knowledge",
    category: "MyOperator · Professional work",
    title: "AI knowledge management and automation",
    summary:
      "Connecting chatbot monitoring, content review and publishing so support teams can close gaps in the knowledge base.",
    problem:
      "Duplicate articles make answers harder to trust. A failed chatbot query can reveal missing information, but only if someone can see the failure and act on it.",
    approach:
      "I designed taxonomy and metadata standards with subject experts, automated review and publishing steps, and built monitoring workflows that surface failures for targeted content creation.",
    challenge:
      "Automating publication still requires expert judgement. Peer review and verification remain part of the workflow, and I train contributors to maintain the same standards across teams.",
    result:
      "The knowledge base lost approximately 77% of its redundant content. Chatbot validation reached 91.76%. Ticket automation across Zoho CRM and Desk remains a design effort. The diagram summarises the process without exposing internal implementation details.",
    flow: ["Query gap", "Review", "Expert input", "Verification", "Publish"],
    stack: [
      "Information architecture",
      "LLM agents",
      "RAG",
      "n8n",
      "Zoho",
      "REST APIs",
    ],
  },
  {
    slug: "changeshield",
    category: "Security engineering · Prototype",
    title: "ChangeShield",
    summary:
      "A two-person approval workflow that records security configuration changes in a tamper-evident history.",
    problem:
      "When a single person can propose and approve the same configuration change, an independent check is missing.",
    approach:
      "I built a prototype with a Node.js backend and a Solidity contract. One administrator proposes the change, and another can accept or reject it.",
    challenge:
      "The active configuration needs to reflect the approval record. The backend waits for successful on-chain execution before applying an approved update.",
    result:
      "The prototype demonstrates separation of duties and a traceable decision history for configuration changes.",
    flow: [
      "Proposal",
      "Validation",
      "Independent review",
      "Contract execution",
      "Update",
    ],
    stack: ["Solidity", "Hardhat", "Node.js"],
    repo: "ChangeShield-Blockchain-Security-Governance",
  },
];
export const skills = [
  [
    "AI & language models",
    "Conversational AI, NLP, prompt engineering, OpenAI API",
    "knowledge",
  ],
  [
    "Retrieval & search",
    "Semantic chunking, RAG, LangChain, vector search",
    "pdf-analyser",
  ],
  [
    "Knowledge governance",
    "Taxonomy, metadata, KCS, content lifecycle",
    "knowledge",
  ],
  [
    "Software engineering",
    "API integration, distributed services, SDLC",
    "experience",
  ],
  [
    "Cloud security",
    "Zero Trust, AWS CloudTrail, anomaly detection",
    "zero-trust",
  ],
  [
    "Workflow automation",
    "Zoho CRM, Desk, n8n, REST APIs, Deluge",
    "knowledge",
  ],
  ["Programming", "Python, Java, JavaScript, TypeScript, SQL", "pdf-analyser"],
  ["Databases & tools", "MySQL, GitLab, Linux, Dokploy", "experience"],
];
export const education = [
  [
    "2025 – 2027",
    "M.Tech in Computer Science and Engineering",
    "The NorthCap University · Cybersecurity and Forensics · In progress",
  ],
  [
    "2021 – 2025",
    "B.Tech in Computer Science and Engineering",
    "Amity University Haryana · CGPA 9.22",
  ],
  [
    "Credential",
    "AWS Knowledge: Cloud Essentials",
    "AWS Training and Certification",
  ],
];
