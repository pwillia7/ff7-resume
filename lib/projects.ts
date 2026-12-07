import type { MateriaKind } from './resume'

export type ProjectCategory = 'ai' | 'web' | 'tools' | 'hobby'

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'AI & Media',
  web: 'Web & Commerce',
  tools: 'Tools',
  hobby: 'Workshop',
}

export const categoryOrb: Record<ProjectCategory, MateriaKind> = {
  ai: 'summon',
  web: 'magic',
  tools: 'support',
  hobby: 'independent',
}

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  description: string
  repo?: string
  url?: string
  writeup?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'sorant',
    name: "Soran't",
    category: 'ai',
    repo: 'sorant',
    url: 'https://sorant.dev',
    featured: true,
    description:
      'A web front end for making video, music, and pictures on your own ComfyUI. Deploys to Vercel; the GPU stays yours.',
  },
  {
    id: 'comfy-workflows',
    name: 'Basic ComfyUI Workflows',
    category: 'ai',
    repo: 'Basic_ComfyUI_Workflows',
    featured: true,
    description:
      'Stable Diffusion workflows for ComfyUI built with as few custom nodes as possible. My most-starred repo.',
  },
  {
    id: 'rcs-bot',
    name: 'RCS Group Bot',
    category: 'ai',
    repo: 'rcs-group-bot',
    writeup: 'https://reticulated.net/dailyai/ai-bot-rcs-group-chat/',
    featured: true,
    description:
      'An AI member for a Google Messages (RCS) group chat. Runs on Vercel and posts from your own Android number.',
  },
  {
    id: 'prompt2chart',
    name: 'prompt2chart',
    category: 'ai',
    repo: 'prompt2chart',
    url: 'https://prompt2chart-next16.vercel.app',
    description: 'Describe a chart in plain words and get Vega-Lite or D3 back, powered by an LLM.',
  },
  {
    id: 'cc-remote',
    name: 'Local Claude Code Remote',
    category: 'ai',
    repo: 'local-claude-code-remote',
    description:
      'Remote-control local Claude Code sessions running through CCR or other LLM gateways from Telegram.',
  },
  {
    id: 'openwebui-tools',
    name: 'Open WebUI Tools',
    category: 'ai',
    repo: 'open-webui-tools',
    description:
      'Tools for Open WebUI, including one that sends an image to a ComfyUI workflow as a prompt.',
  },
  {
    id: 'flux-lora',
    name: 'Flux Dev LoRA Guide',
    category: 'ai',
    writeup: 'https://reticulated.net/dailyai/creating-a-flux-dev-lora-full-guide/',
    description: 'A full walkthrough for training your own Flux Dev LoRA.',
  },
  {
    id: 'history-restore',
    name: 'Restored History series',
    category: 'ai',
    url: 'https://reticulated.net/dailyai/',
    description:
      'Color and detail passes on historical photos: WW1 balloon photography, 1905 Humble Oil, 1840 London, and old Austin.',
  },
  {
    id: 'ai-storemaker',
    name: 'BigCommerce AI Storemaker',
    category: 'web',
    repo: 'BigCommerce-AI-Storemaker',
    featured: true,
    description:
      'Generates a full demo storefront with AI so SEs can show the platform with a brand that looks like the prospect.',
  },
  {
    id: 'vercel-store',
    name: 'Vercel Store',
    category: 'web',
    repo: 'Vercel_Store',
    url: 'https://vercel-store-84mj.vercel.app/',
    description: 'A sample swag store using the latest Next.js 16 features.',
  },
  {
    id: 'dallepedia',
    name: 'Dallepedia',
    category: 'web',
    repo: 'Dallepedia',
    description: 'Crowdsourced, modernized Wikipedia pictures made with DALL·E and ChatGPT.',
  },
  {
    id: 'adventure-maker',
    name: 'GPT Adventure Game Maker',
    category: 'web',
    repo: 'GPTAdventureGameMaker',
    description: 'A three.js framework that turns JSON files into 3D text adventure games, plus an editor.',
  },
  {
    id: 'text-bookmarklet',
    name: 'Text Bookmarklet',
    category: 'tools',
    repo: 'Text_Bookmarklet',
    description: 'A bookmarklet to take and save notes locally, on any page.',
  },
  {
    id: 'bsky-poster',
    name: 'Bluesky Spreadsheet Poster',
    category: 'tools',
    repo: 'Bsky_Spreadsheet_Poster',
    description: 'Schedules and posts to Bluesky for multiple accounts from a Google Sheet.',
  },
  {
    id: 'bc-uploader',
    name: 'BC Automated File Uploader',
    category: 'tools',
    repo: 'BigCommerce_Automated_File_Uploader',
    description: 'Selenium tool for bulk file uploads through the BigCommerce admin UI.',
  },
  {
    id: 'sdwebui-tester',
    name: 'SD WebUI API Tester',
    category: 'tools',
    repo: 'sdwebui-api-testingtool',
    description: 'Bulk-test Automatic1111 API calls.',
  },
  {
    id: 'mandalamaker',
    name: 'Mandala Maker',
    category: 'hobby',
    repo: 'mandalamaker',
    description: 'Auto-generates mandala layers in SVG for laser-cutting projects.',
  },
  {
    id: 'iracing-replays',
    name: 'iRacing Replay Director',
    category: 'hobby',
    writeup: 'https://reticulated.net/posts/how-to-record-better-iracing-replays-in-2026/',
    description: 'A guide and download for recording better iRacing replays.',
  },
  {
    id: 'wind-sim',
    name: 'Sim Racing Wind Simulator',
    category: 'hobby',
    writeup: 'https://reticulated.net/posts/simfans/',
    description: 'Speed-matched fans for a sim racing rig.',
  },
  {
    id: 'printer-stream',
    name: '3D Printer Live Stream',
    category: 'hobby',
    writeup: 'https://reticulated.net/posts/making-the-ideal-3d-printer-montioring-live-stream/',
    description: 'Building the ideal 3D printer monitoring live stream.',
  },
]
