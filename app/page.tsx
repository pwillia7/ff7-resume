import Image from "next/image";
import { Suspense } from "react";
import {
  Badge,
  CharacterCard,
  Skeleton,
  StatTable,
  Window,
} from "@/components/mako";
import { TypedDialog } from "@/components/typed-dialog";
import { Orb } from "@/components/orb";
import { PageTitle } from "@/components/page-title";
import { getJournal, getRepoStats } from "@/lib/data";
import { projects } from "@/lib/projects";
import { jobs, profile, summary } from "@/lib/resume";

const stats = [
  { label: "Years in the field", value: profile.yearsExperience },
  { label: "Regions covered", value: 4 },
];

export default function StatusPage() {
  return (
    <>
      <PageTitle title="Status" />

      <Window className="status-hero">
        <div className="status-left">
          <CharacterCard
            name={profile.name}
            level={profile.yearsExperience}
            hp={9480}
            maxHp={9999}
            mp={812}
            maxMp={999}
            expPercent={72}
            limitPercent={100}
            limitLevel={4}
            portrait={
              <Image
                src="https://avatars.githubusercontent.com/u/2740626?v=4&s=192"
                alt={`Portrait of ${profile.name}`}
                width={96}
                height={96}
                preload
                className="portrait"
              />
            }
          />
          <StatTable rows={stats} className="hero-stats" style={{ columnGap: 48 }} />
        </div>
        <div className="status-role">
          <p className="mako-label">Job</p>
          <h1 className="status-title">{profile.title}</h1>
          <p className="mako-muted">
            {jobs[0].role} at {jobs[0].company}
          </p>
        </div>
      </Window>

      <TypedDialog speaker={profile.shortName} text={profile.tagline} />

      <div className="status-grid">
        <Window className="status-summary">
          <h2 className="mako-label section-label">Summary</h2>
          <ul className="bullets">
            {summary.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Window>

        <div className="status-side">
          <Suspense fallback={<LatestSkeleton />}>
            <Latest />
          </Suspense>
        </div>
      </div>
    </>
  );
}

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

async function Latest() {
  const [{ posts }, { repos }] = await Promise.all([
    getJournal(),
    getRepoStats(),
  ]);
  const post = posts[0];
  const featured = projects.find((p) => p.id === "sorant")!;
  const repo = repos.find((r) => r.name === featured.repo);

  return (
    <>
      <Window className="status-latest">
        <h2 className="latest-head">
          <Orb kind="summon" />
          <span className="mako-label">Rare item</span>
        </h2>
        <p className="latest-title">
          <a href={featured.url} target="_blank" rel="noreferrer">
            {featured.name}
          </a>
          {repo && repo.stars > 0 ? (
            <Badge variant="yellow">★ {repo.stars}</Badge>
          ) : null}
        </p>
        <p className="latest-desc">{featured.description}</p>
      </Window>

      <Window className="status-latest">
        <h2 className="latest-head">
          <Orb kind="magic" />
          <span className="mako-label">Latest post</span>
        </h2>
        {post ? (
          <>
            <p className="latest-title">
              <a href={post.url} target="_blank" rel="noreferrer">
                {post.title}
              </a>
            </p>
            <time dateTime={post.date} className="mako-num latest-date">
              {shortDate.format(new Date(post.date))}
            </time>
          </>
        ) : (
          <p className="latest-desc">
            <a href={profile.links.blog}>Read the journal at reticulated.net</a>
          </p>
        )}
      </Window>
    </>
  );
}

function LatestSkeleton() {
  return (
    <>
      <Window className="status-latest">
        <Skeleton height={20} width="50%" />
        <Skeleton height={28} />
      </Window>
      <Window className="status-latest">
        <Skeleton height={20} width="50%" />
        <Skeleton height={28} />
      </Window>
    </>
  );
}
