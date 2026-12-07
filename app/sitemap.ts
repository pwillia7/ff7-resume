import type { MetadataRoute } from 'next'

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://resume.reticulated.net'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/equip', '/materia', '/items', '/journal', '/save'].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === '/items' || path === '/journal' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))
}
