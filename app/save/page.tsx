import type { Metadata } from 'next'
import { Window } from '@/components/mako'
import { Orb } from '@/components/orb'
import { PageTitle } from '@/components/page-title'
import { profile } from '@/lib/resume'
import type { MateriaKind } from '@/lib/resume'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name}.`,
}

const slots: { label: string; value: string; href: string; kind: MateriaKind }[] = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, kind: 'magic' },
  { label: 'LinkedIn', value: 'in/ptkwilliams', href: profile.links.linkedin, kind: 'command' },
  { label: 'GitHub', value: 'pwillia7', href: profile.links.github, kind: 'support' },
  { label: 'Blog', value: 'reticulated.net', href: profile.links.blog, kind: 'summon' },
  { label: 'Bluesky', value: '@reticulated.net', href: profile.links.bluesky, kind: 'independent' },
]

export default function SavePage() {
  return (
    <>
      <PageTitle title="Save" help="Choose a slot to get in touch." />
      <ol className="save-slots">
        {slots.map((slot, i) => (
          <li key={slot.label}>
            <Window compact className="save-slot">
              <a href={slot.href} className="save-link" target={slot.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="mako-label save-num">Slot {String(i + 1).padStart(2, '0')}</span>
                <span className="save-label">
                  <Orb kind={slot.kind} />
                  {slot.label}
                </span>
                <span className="save-value">{slot.value}</span>
              </a>
            </Window>
          </li>
        ))}
      </ol>
      <Window compact>
        <p>
          <span className="mako-label">Base</span> {profile.location}
        </p>
      </Window>
    </>
  )
}
