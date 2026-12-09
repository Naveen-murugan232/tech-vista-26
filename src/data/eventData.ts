export interface NavItem {
  label: string;
  href: string;
}

export interface TopicItem {
  code: string;
  title: string;
  iconKey:
    | 'everyday-ai'
    | 'ml-problem'
    | 'smart-agri'
    | 'iot-auto'
    | 'ai-health'
    | 'agentic-ai'
    | 'xai'
    | 'federated'
    | 'multimodal'
    | 'rag';
}

export interface RuleSubPoint {
  text: string;
  subPoints?: string[];
}

export interface RuleCategory {
  id: string;
  code: string;
  title: string;
  iconKey:
    | 'general'
    | 'presentation'
    | 'mandatory-ai'
    | 'disclosure'
    | 'prompt-doc'
    | 'submission'
    | 'instructions'
    | 'judging';
  rules: RuleSubPoint[];
}

export interface DisclosureElement {
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'tools'
    | 'reasons'
    | 'purpose'
    | 'prompts'
    | 'contributions'
    | 'limitations'
    | 'verification'
    | 'human';
}

export type TeamClassFilter = 'All Members' | 'I MCA' | 'II MCA' | 'I B.Sc' | 'II B.Sc' | 'III B.Sc';

export interface TeamMember {
  name: string;
  studentId: string;
  departmentYear: Exclude<TeamClassFilter, 'All Members'>;
  isLeader?: boolean;
}

export const EVENT_INFO = {
  title: 'TECH VISTA ’26',
  subtitle: 'AI-POWERED PPT COMPETITION',
  department: 'Department of Computer Science and Applications',
  institution: 'Gandhigram Rural Institute',
  competitionDate: '22 DECEMBER 2026',
  submissionDeadline: '18 DECEMBER 2026',
  categories: ['UNDERGRADUATE (UG)', 'POSTGRADUATE (PG)'],
  officialEmail: 'interfacetechvista2k26@gmail.com',
  contactPhone: '6383691858',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'UG Topics', href: '#ug-topics' },
  { label: 'PG Topics', href: '#pg-topics' },
  { label: 'Rules & Regulations', href: '#rules' },
  { label: 'Submission', href: '#submission' },
  { label: 'Organising Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export const EVENT_HIGHLIGHTS = [
  {
    id: 'categories',
    title: 'UG and PG Categories',
    detail: 'Separate competition tracks tailored for Undergraduate and Postgraduate students.',
  },
  {
    id: 'team-size',
    title: 'Exactly 2 Members per Team',
    detail: 'Collaborative two-member teams where both presenters participate actively.',
  },
  {
    id: 'ai-usage',
    title: 'Mandatory AI Usage',
    detail: 'AI tools are required for assisting with both content creation and slide design.',
  },
  {
    id: 'presentation-time',
    title: '7-Minute Presentation',
    detail: 'Focused seven-minute technical talk presenting your topic clearly and logically.',
  },
  {
    id: 'qa-time',
    title: 'Maximum 3-Minute Q&A',
    detail: 'Up to three minutes of interactive Question and Answer session with judges.',
  },
  {
    id: 'slide-count',
    title: '8–10 Slides',
    detail: 'Minimum of 8 slides and maximum of 10 slides, including the AI Disclosure Slide.',
  },
] as const;

export const UG_TOPICS: TopicItem[] = [
  {
    code: 'TOPIC 01',
    title: 'Artificial Intelligence and Its Applications in Everyday Life',
    iconKey: 'everyday-ai',
  },
  {
    code: 'TOPIC 02',
    title: 'Machine Learning for Real-World Problem Solving',
    iconKey: 'ml-problem',
  },
  {
    code: 'TOPIC 03',
    title: 'AI-Powered Smart Agriculture and Precision Farming',
    iconKey: 'smart-agri',
  },
  {
    code: 'TOPIC 04',
    title: 'Internet of Things (IoT) and Intelligent Automation',
    iconKey: 'iot-auto',
  },
  {
    code: 'TOPIC 05',
    title: 'AI in Healthcare: Intelligent Disease Detection',
    iconKey: 'ai-health',
  },
];

export const PG_TOPICS: TopicItem[] = [
  {
    code: 'TOPIC 01',
    title: 'Agentic AI: Autonomous Intelligent Systems and the Future of AI',
    iconKey: 'agentic-ai',
  },
  {
    code: 'TOPIC 02',
    title: 'Explainable AI (XAI): Making Artificial Intelligence Transparent and Interpretable',
    iconKey: 'xai',
  },
  {
    code: 'TOPIC 03',
    title: 'Federated Learning: Privacy-Preserving Distributed Machine Learning',
    iconKey: 'federated',
  },
  {
    code: 'TOPIC 04',
    title: 'Multimodal Large Language Models and Foundation Models',
    iconKey: 'multimodal',
  },
  {
    code: 'TOPIC 05',
    title: 'Retrieval-Augmented Generation (RAG): Enhancing LLMs with External Knowledge',
    iconKey: 'rag',
  },
];

export const RULES_CATEGORIES: RuleCategory[] = [
  {
    id: 'general',
    code: 'A',
    title: 'GENERAL RULES',
    iconKey: 'general',
    rules: [
      { text: 'The competition is open to both UG and PG students.' },
      { text: 'Each team must consist of exactly 2 members.' },
      { text: 'Both team members must participate in the presentation.' },
      { text: 'Participants must choose one topic from the five themes provided by the organisers.' },
      { text: "The selected topic must belong to the participant's respective category (UG or PG)." },
      { text: 'Each team can submit only one PowerPoint presentation.' },
      { text: 'The presentation must be prepared in English.' },
      { text: 'Participants are responsible for the originality, accuracy and quality of their presentation.' },
    ],
  },
  {
    id: 'presentation',
    code: 'B',
    title: 'PRESENTATION GUIDELINES',
    iconKey: 'presentation',
    rules: [
      { text: 'The presentation must contain a minimum of 8 slides and a maximum of 10 slides.' },
      { text: 'Each team will be given 7 minutes for the presentation.' },
      { text: 'A maximum of 3 minutes will be allocated for the Question and Answer session.' },
      { text: 'The total time allocated to each team is 10 minutes.' },
      { text: 'Both team members must actively participate in presenting the content.' },
      { text: 'Presentations must be clear, technically relevant, well-structured and visually appealing.' },
      { text: 'Participants must explain the selected topic with proper understanding rather than simply reading the slides.' },
    ],
  },
  {
    id: 'mandatory-ai',
    code: 'C',
    title: 'MANDATORY AI USAGE',
    iconKey: 'mandatory-ai',
    rules: [
      { text: 'The use of Artificial Intelligence tools is mandatory for both content creation and slide design.' },
      { text: 'Participants must use AI tools to assist in generating presentation content and designing slides.' },
      { text: 'Fully manual PowerPoint presentations without AI assistance are not permitted.' },
      { text: 'Ready-made or downloaded PowerPoint presentations are strictly prohibited.' },
      { text: 'Participants must create their own presentation using AI tools and their own inputs.' },
      { text: 'AI-generated information must be reviewed and verified by participants before submission.' },
      { text: 'Participants must understand the content generated with AI and be prepared to explain it during the presentation.' },
    ],
  },
  {
    id: 'disclosure',
    code: 'D',
    title: 'AI DISCLOSURE SLIDE – MANDATORY',
    iconKey: 'disclosure',
    rules: [
      { text: 'Every presentation must contain a dedicated AI Disclosure Slide.' },
      { text: 'The AI Disclosure Slide must be placed immediately before the final Thank You slide.' },
      { text: 'The slide must clearly mention all AI tools used.' },
      { text: 'Participants must explain the reasons for selecting those AI tools.' },
      { text: 'Participants must specify the purpose for which each AI tool was used.' },
      { text: 'Participants must include the actual prompts used during AI-assisted content creation and slide design.' },
      { text: 'Participants must clearly explain the contributions made by AI tools.' },
      { text: 'Participants must mention the limitations of AI-generated content.' },
      { text: 'Participants must explain how AI-generated information was verified.' },
      { text: 'Participants must clearly identify their own contributions to the presentation.' },
      { text: 'The AI Disclosure Slide must be honest, clear and complete.' },
    ],
  },
  {
    id: 'prompt-doc',
    code: 'E',
    title: 'AI PROMPT DOCUMENT SUBMISSION',
    iconKey: 'prompt-doc',
    rules: [
      { text: 'A separate document containing all actual prompts used during the presentation creation process is mandatory.' },
      { text: 'The prompt document must be submitted along with the PowerPoint presentation.' },
      { text: 'The document must include prompts used for content generation, research assistance, slide design, image generation and other AI-assisted activities, wherever applicable.' },
      { text: 'Participants must provide the actual prompts used rather than fabricated or sample prompts.' },
      { text: 'The submitted prompt document must correspond to the AI tools and activities disclosed in the presentation.' },
    ],
  },
  {
    id: 'submission',
    code: 'F',
    title: 'SUBMISSION GUIDELINES',
    iconKey: 'submission',
    rules: [
      { text: 'Participants must submit their presentation in PPT or PPTX format.' },
      { text: 'The separate AI Prompt Document must also be submitted.' },
      { text: 'Both files must be sent to the official competition email address: interfacetechvista2k26@gmail.com.' },
      {
        text: 'The submission email must clearly mention the following details:',
        subPoints: [
          'College Name',
          'Selected Topic Name',
          'UG/PG Category',
          'Names of Both Team Members',
        ],
      },
      { text: 'The submission deadline is 18 December 2026.' },
      { text: 'Participants must bring backup copies of both submitted files on a USB drive.' },
      { text: 'Participants are responsible for ensuring that the submitted files are complete and accessible.' },
    ],
  },
  {
    id: 'instructions',
    code: 'G',
    title: 'IMPORTANT INSTRUCTIONS',
    iconKey: 'instructions',
    rules: [
      { text: 'Any changes to the submitted presentation after submission require prior approval from the organisers.' },
      { text: 'Late submissions may not be accepted.' },
      { text: 'Participants must follow the time limit and presentation guidelines.' },
      { text: 'Participants must be prepared to answer questions from the judges.' },
      { text: 'Participants must ensure that all AI-generated information is accurate and appropriately verified.' },
    ],
  },
  {
    id: 'judging',
    code: 'H',
    title: "JUDGING AND ORGANISERS' DECISION",
    iconKey: 'judging',
    rules: [
      { text: 'Presentations will be evaluated by the judges.' },
      { text: 'The final decision of the judges and organising committee shall be binding.' },
      { text: 'Participants are expected to follow all instructions provided by the organisers during the competition.' },
    ],
  },
];

export const DISCLOSURE_ITEMS: DisclosureElement[] = [
  {
    number: '01',
    title: 'AI Tools Used',
    description: 'Clearly list every AI assistant, slide generator, or image model used.',
    iconKey: 'tools',
  },
  {
    number: '02',
    title: 'Reasons for Tool Selection',
    description: 'Explain why each specific AI tool was chosen for your workflow.',
    iconKey: 'reasons',
  },
  {
    number: '03',
    title: 'Purpose of AI Usage',
    description: 'Specify whether each tool handled ideation, outlining, visuals, or design.',
    iconKey: 'purpose',
  },
  {
    number: '04',
    title: 'Actual Prompts',
    description: 'Include the real prompts entered during content creation and slide design.',
    iconKey: 'prompts',
  },
  {
    number: '05',
    title: 'AI Contributions',
    description: 'Detail what parts of text, structure, or graphics came from AI outputs.',
    iconKey: 'contributions',
  },
  {
    number: '06',
    title: 'AI Limitations',
    description: 'Note inaccuracies, gaps, or generic phrasing observed in AI responses.',
    iconKey: 'limitations',
  },
  {
    number: '07',
    title: 'Verification Methods',
    description: 'Describe how your team fact-checked and validated technical accuracy.',
    iconKey: 'verification',
  },
  {
    number: '08',
    title: "Participants' Own Contributions",
    description: 'Highlight original synthesis, editing, domain insight, and slide refinement.',
    iconKey: 'human',
  },
];

export const AI_WORKFLOW_STEPS = [
  'TOPIC SELECTION',
  'AI-ASSISTED RESEARCH',
  'CONTENT CREATION',
  'AI SLIDE DESIGN',
  'VERIFICATION',
  'AI DISCLOSURE',
  'FINAL PRESENTATION',
] as const;

export const TEAM_FILTERS: TeamClassFilter[] = [
  'All Members',
  'I MCA',
  'II MCA',
  'I B.Sc',
  'II B.Sc',
  'III B.Sc',
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'NAVEEN M.', studentId: '25322012', departmentYear: 'II MCA', isLeader: true },
  { name: 'DHANUJA R.', studentId: '25322009', departmentYear: 'II MCA' },
  { name: 'KAVIYA DHARSHINI R.', studentId: '26226010', departmentYear: 'I B.Sc' },
  { name: 'PERARASI P.', studentId: '26226014', departmentYear: 'I B.Sc' },
  { name: 'ROOPESH S.', studentId: '26226019', departmentYear: 'I B.Sc' },
  { name: 'THARMASAMVARTHINI G.', studentId: '26226012', departmentYear: 'I B.Sc' },
  { name: 'ABIRAMI A', studentId: '25226051', departmentYear: 'II B.Sc' },
  { name: 'MOHANA A', studentId: '25226065', departmentYear: 'II B.Sc' },
  { name: 'NIVETHA M', studentId: '25226048', departmentYear: 'II B.Sc' },
  { name: 'RAHAV I R', studentId: '25226029', departmentYear: 'II B.Sc' },
  { name: 'LIVYA DHARSHINI S', studentId: '24226043', departmentYear: 'III B.Sc' },
  { name: 'SIVA PRIYA R', studentId: '24226012', departmentYear: 'III B.Sc' },
  { name: 'VISHNU P.K', studentId: '24226048', departmentYear: 'III B.Sc' },
  { name: 'HARISH K', studentId: '26322025', departmentYear: 'I MCA' },
  { name: 'YUVANRAJA M', studentId: '26322029', departmentYear: 'I MCA' },
  { name: 'SHARMILA K', studentId: '26322002', departmentYear: 'I MCA' },
];
