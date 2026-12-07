export type Post = {
  title: string
  url: string
  date: string
  summary: string
  section: 'Daily A.I.' | 'Post'
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  mdash: '—',
  ndash: '–',
}

function decode(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m)
}

function pick(item: string, tag: string) {
  const match = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))
  return match ? decode(match[1]).trim() : ''
}

export function parseFeed(xml: string): Post[] {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? []
  return items.map((item) => {
    const url = pick(item, 'link')
    const summary = decode(pick(item, 'description'))
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    return {
      title: pick(item, 'title'),
      url,
      date: new Date(pick(item, 'pubDate')).toISOString(),
      summary: summary.length > 180 ? `${summary.slice(0, 177).trimEnd()}…` : summary,
      section: url.includes('/dailyai/') ? 'Daily A.I.' : 'Post',
    }
  })
}
