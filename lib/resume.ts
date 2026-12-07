export const profile = {
  name: 'Patrick Williams',
  shortName: 'Patrick',
  title: 'Technical Global Solutions Consulting Leader',
  tagline:
    'Driving revenue growth, partner ecosystems, and enterprise platform adoption, and building things on the side.',
  location: 'Austin, TX',
  yearsExperience: 15,
  email: 'REMOVED',
  links: {
    github: 'https://github.com/pwillia7',
    linkedin: 'https://www.linkedin.com/in/ptkwilliams/',
    blog: 'https://reticulated.net/',
    bluesky: 'https://bsky.app/profile/reticulated.net',
  },
} as const

export const summary = [
  '15 years helping enterprise brands, retailers, and SI partners win agentic and grow on commerce platforms.',
  'Builds and leads partner solutions engineering: discovery, architecture, and enablement.',
  'Hands-on full-stack and AI engineer: Next.js, React, Python, LLMs, and open source AI.',
]

export type Job = {
  id: string
  company: string
  role: string
  start: string
  end: string
  location: string
  blurb?: string
  highlights: string[]
}

export const jobs: Job[] = [
  {
    id: 'vercel-pse',
    company: 'Vercel',
    role: 'Sr. Partner Solutions Engineer',
    start: 'Jul 2026',
    end: 'Present',
    location: 'Austin, TX',
    highlights: [
      'Helps Vercel partners understand the platform and get enabled on it.',
      'Unlocks new ways for Vercel to work with its partners.',
      "Builds templates, tools, and applications that make it easier for customers to use Vercel together with partners' technologies.",
    ],
  },
  {
    id: 'commerce-sr-mgr',
    company: 'Commerce (formerly BigCommerce)',
    role: 'Sr Manager, Global Partner Solutions Engineering',
    start: 'Mar 2022',
    end: 'Jul 2026',
    location: 'Austin, TX',
    highlights: [
      'Built and grew the global Partner Solutions Engineering program to acquire and enable partners: win rates rose 50% when partners were involved, and SE and Sales teams scaled further.',
      'Hired, onboarded, and managed a team of 5 Partner SEs across US, LATAM, APAC, and EMEA supporting Partner Account Managers on acquisition, technical onboarding, and enablement.',
      'Aligned solutions strategy with KPIs and target verticals alongside sales, product, dev advocacy, education, and product marketing.',
      'Guided complex custom solutions and integrations on the platform for key accounts and first launches.',
      'Mentored SEs across the broader global team.',
      'Built tools and processes that helped SE and internal teams demo the platform, such as the AI Storemaker.',
    ],
  },
  {
    id: 'bigcommerce-ssc',
    company: 'BigCommerce',
    role: 'Senior Solutions Consultant',
    start: 'Feb 2019',
    end: 'Mar 2022',
    location: 'Austin, TX',
    blurb:
      'Partner SE for acquisition and activation of SIs and agencies across NA, EMEA, and APAC, working with Channel Account Managers, product leadership, and partner technical leaders.',
    highlights: [
      'Recognized as pre-sales MVP FY19. Beat global acquisition, SAL, and MRR targets every quarter in FY19 and FY20.',
      'Led the effort to acquire large global agencies in FY20, including Deloitte, PFSWeb, and Publicis Sapient.',
      'Helped build and run partner summits in Sydney, Austin, Irvine, and Singapore.',
      'Worked with product and sales to launch and refine the headless offering and its messaging.',
      'Regular contributor to the BC Blog, DevDocs, webinars, and training videos.',
      'Reworked Partner SE rules of engagement and processes; hired and onboarded a new team member in FY20.',
    ],
  },
  {
    id: 'bv-ssc',
    company: 'Bazaarvoice',
    role: 'Senior Solutions Consultant',
    start: '2014',
    end: '2019',
    location: 'Austin, TX',
    highlights: [
      'Consistently achieved over 100% of quota; repeatedly recognized for top performance and impact.',
      'Grew the user base by showing customers how the Bazaarvoice vision raises profitability, and exactly how it integrates with their platform.',
      'Designed a scalable Solutions Consultant workflow mapped to new implementation initiatives.',
      'Ran discovery sessions, technical deep-dives, and demos, remote and on-site, across many verticals.',
      'Supported global accounts, automotive, and APAC teams; led partner webinars on new launches.',
      'Chosen to mentor and train new Solutions Consultants.',
    ],
  },
  {
    id: 'bv-l2',
    company: 'Bazaarvoice',
    role: 'L2 Support Engineer',
    start: '2011',
    end: '2014',
    location: 'Austin, TX',
    highlights: [
      'Resolved technical issues for English- and French-speaking clients with creative solutions.',
      'Technical resource for the Support Analyst team on investigations and client calls.',
      'Built internal tools that improved efficiency and Salesforce usability across the global org.',
      'Promoted to manage the largest retail accounts when support moved to a named-account model.',
    ],
  },
]

export const education = {
  school: "St. Edward's University",
  location: 'Austin, TX',
  year: '2011',
  degree: 'B.S. Business Administration, International Business (French specialization)',
  notes: ['Vice President & Co-Founder, Entrepreneurship Club', "Dean's List 2010–2011"],
}

export type MateriaKind = 'magic' | 'support' | 'command' | 'independent' | 'summon'

export type SkillGroup = {
  kind: MateriaKind
  label: string
  description: string
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    kind: 'command',
    label: 'Command',
    description: 'Leading teams and programs',
    skills: [
      { name: 'Partner SE Leadership', level: 5 },
      { name: 'Program Building', level: 5 },
      { name: 'Hiring & Mentoring', level: 4 },
      { name: 'Cross-functional GTM', level: 4 },
    ],
  },
  {
    kind: 'support',
    label: 'Support',
    description: 'Making other people win',
    skills: [
      { name: 'Discovery & Demos', level: 5 },
      { name: 'Solution Architecture', level: 5 },
      { name: 'Partner Enablement', level: 5 },
      { name: 'Exec Communication', level: 4 },
      { name: 'Field → Product Feedback', level: 4 },
    ],
  },
  {
    kind: 'magic',
    label: 'Magic',
    description: 'Engineering',
    skills: [
      { name: 'Next.js / React', level: 5 },
      { name: 'JavaScript / TypeScript', level: 5 },
      { name: 'Python', level: 4 },
      { name: 'REST / GraphQL APIs', level: 5 },
      { name: 'SQL', level: 3 },
      { name: 'PHP', level: 3 },
      { name: 'CSS / HTML', level: 4 },
    ],
  },
  {
    kind: 'summon',
    label: 'Summon',
    description: 'AI and generative media',
    skills: [
      { name: 'LLM Apps & Agents', level: 5 },
      { name: 'Fine-tuning / LoRA', level: 4 },
      { name: 'ComfyUI / Stable Diffusion', level: 5 },
      { name: 'MCP & Tooling', level: 4 },
    ],
  },
  {
    kind: 'independent',
    label: 'Independent',
    description: 'Always equipped',
    skills: [
      { name: 'French', level: 3 },
      { name: 'SEO / GEO / AEO', level: 4 },
      { name: 'Public Speaking', level: 4 },
      { name: 'Writing', level: 4 },
    ],
  },
]

export const clients = [
  { vertical: 'Financial services', names: 'AMEX, H&R Block' },
  { vertical: 'Automotive', names: 'Jaguar, KBB' },
  { vertical: 'Healthcare', names: 'MetLife' },
  { vertical: 'CPG', names: 'P&G, J&J' },
  { vertical: 'IR 500 retail', names: 'Walmart, B&H' },
  { vertical: 'Beauty', names: 'Sephora, e.l.f.' },
  { vertical: 'Electronics', names: 'Lenovo' },
  { vertical: 'Apparel', names: "Uniqlo, The Children's Place" },
  { vertical: 'GSI / agency partners', names: 'EPAM, Accenture, WPP, Deloitte, Publicis Sapient' },
]
