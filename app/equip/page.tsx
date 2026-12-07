import type { Metadata } from 'next'
import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Window } from '@/components/mako'
import { PageTitle } from '@/components/page-title'
import { clients, education, jobs } from '@/lib/resume'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Partner solutions engineering at Vercel, partner SE leadership at Commerce (BigCommerce), and solutions consulting at Bazaarvoice.',
}

const SLOTS = ['Wpn.', 'Arm.', 'Acc.', 'Acc.', 'Acc.']

export default function EquipPage() {
  return (
    <>
      <PageTitle title="Equip" help="Work history, newest first." />

      <Window className="equip-slots">
        <h2 className="mako-label section-label">Equipped</h2>
        <nav aria-label="Roles">
          <ul>
            {jobs.map((job, i) => (
              <li key={job.id}>
                <a href={`#${job.id}`} className="mako-list-item equip-link">
                  <span className="mako-label equip-slot">{SLOTS[i]}</span>
                  <span className="equip-role">{job.role}</span>
                  <span className="mako-muted equip-years">
                    {job.start.replace(/^\w+ /, '')}–{job.end === 'Present' ? 'now' : job.end.replace(/^\w+ /, '')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Window>

      <ol className="job-list">
        {jobs.map((job) => (
          <li key={job.id} id={job.id} className="job">
            <Window>
              <header className="job-head">
                <div>
                  <h2 className="job-role">{job.role}</h2>
                  <p className="mako-label job-company">{job.company}</p>
                </div>
                <Badge variant={job.end === 'Present' ? 'yellow' : 'cyan'}>
                  {job.start} – {job.end}
                </Badge>
              </header>
              {job.blurb ? <p className="job-blurb mako-muted">{job.blurb}</p> : null}
              <ul className="bullets">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Window>
          </li>
        ))}
      </ol>

      <div className="equip-extra">
      <Window>
        <h2 className="mako-label section-label">Clients and partners</h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vertical</TableHead>
              <TableHead>Worked with</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((c) => (
              <TableRow key={c.vertical}>
                <TableCell>{c.vertical}</TableCell>
                <TableCell>{c.names}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Window>

      <Window>
        <h2 className="mako-label section-label">Education</h2>
        <p className="job-role">{education.school}</p>
        <p className="mako-muted">
          {education.degree}, {education.year}
        </p>
        <ul className="bullets">
          {education.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </Window>
      </div>
    </>
  )
}
