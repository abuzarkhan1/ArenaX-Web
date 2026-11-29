import { ArrowUpRight, Briefcase, Mail, MapPin, Plus, Rocket, Shield, Users } from 'lucide-react';
import { SEO } from '../SEO';
import PageHero from '../page/PageHero';
import { CAREERS_EMAIL, JOBS, applyHref } from '../../data/jobs';
import { SITE_URL } from '../../data/app';

const WHY = [
  { icon: Rocket, title: 'Build from day one', text: 'A small team means your work ships fast and players feel it straight away.' },
  { icon: Users, title: 'Work with the community', text: 'You will work closely with players, organizers and creators every week.' },
  { icon: Shield, title: 'Play it fair', text: 'We care about fair matches and getting results and payments right.' },
];

const STEPS = [
  { title: 'Email us', text: `Send your application to ${CAREERS_EMAIL} with the role in the subject.` },
  { title: 'Short chat', text: 'If it looks like a fit, we set up a call to get to know each other.' },
  { title: 'Small task', text: 'For some roles we ask for a short, practical task related to the job.' },
];

export default function CareersPage() {
  return (
    <>
      <SEO
        title="Careers | ArenaX"
        description="Join the ArenaX team. Open roles in engineering, tournament operations and community for Pakistan's Free Fire tournament platform."
        canonical={`${SITE_URL}/careers`}
      />
      <PageHero crumb="Careers" title="Build the arena" highlight={<><br />with us.</>} image="/art/bg-organizer.webp"
        subtitle="ArenaX runs Free Fire tournaments for players across Pakistan. We are a small team looking for people who love competitive gaming and want to build something big.">
        <div className="ag-page-meta">
          <span className="ag-chip ag-chip--green">{JOBS.length} open roles</span>
          <span className="ag-chip">Remote friendly</span>
        </div>
      </PageHero>

      <div className="ag-page-body">
        <div className="ag-why-grid">
          {WHY.map(({ icon: Icon, title, text }) => (
            <article key={title} className="ag-card ag-why">
              <span className="ag-tile"><Icon size={22} /></span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <section className="ag-jobs" aria-labelledby="roles-title">
          <div className="ag-jobs-head">
            <h2 id="roles-title">Open <em>roles</em></h2>
            <p>Tap a role to see the details.</p>
          </div>

          {JOBS.map((job, i) => (
            <details key={job.id} className="ag-card ag-job" open={i === 0}>
              <summary>
                <span className="ag-job-title">
                  <small>{job.team}</small>
                  <strong>{job.title}</strong>
                  <span className="ag-job-meta">
                    <span className="ag-chip ag-chip--green"><Briefcase size={12} aria-hidden="true" /> {job.type}</span>
                    <span className="ag-chip"><MapPin size={12} aria-hidden="true" /> {job.location}</span>
                  </span>
                </span>
                <Plus size={20} aria-hidden="true" />
              </summary>
              <div className="ag-job-body">
                <p className="ag-job-summary">{job.summary}</p>
                <div className="ag-job-cols">
                  <div>
                    <h3>What you’ll do</h3>
                    <ul className="ag-legal-list">{job.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
                  </div>
                  <div>
                    <h3>What we’re looking for</h3>
                    <ul className="ag-legal-list">{job.requirements.map((r) => <li key={r}>{r}</li>)}</ul>
                  </div>
                </div>
                <div className="ag-job-apply">
                  <a className="ag-btn" href={applyHref(job.title, job.include)}><Mail size={17} /> Apply by email</a>
                  <p>Include {job.include}.</p>
                </div>
              </div>
            </details>
          ))}
        </section>

        <section className="ag-card ag-ambassador" aria-labelledby="ambassador-title">
          <div>
            <span className="ag-eyebrow ag-eyebrow--gold">Always open</span>
            <h2 id="ambassador-title">Moderator & <span className="gold">Ambassador</span> program</h2>
            <p>Run scrims, manage a Free Fire community or create content? Help us grow ArenaX in your city or community.</p>
          </div>
          <a className="ag-btn ag-btn--ghost" href={applyHref('Moderator / Ambassador program', 'your Free Fire UID and your community or channel links')}>
            Join the program <ArrowUpRight size={17} />
          </a>
        </section>

        <div className="ag-hire-steps">
          <h2>How hiring <em>works</em></h2>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title} className="ag-card">
                <span>0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="ag-hire-general">
            Don’t see your role? Email <a className="ag-inline-link" href={applyHref('General application', 'your CV and what you would like to work on')}>{CAREERS_EMAIL}</a> and tell us how you would help.
          </p>
        </div>
      </div>
    </>
  );
}
