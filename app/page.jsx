import Image from 'next/image'
import Link from 'next/link'
import ProjectShot from '@/components/ProjectShot'
import { profile, projects, otherProjects, experience, education, skills, cvs } from '@/lib/data'

export default function Home() {
  return (
    <>
      <Intro />
      <Work />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}

function Intro() {
  return (
    <section className='container pb-14 pt-12 md:pb-20 md:pt-16'>
      <div className='flex items-center gap-4'>
        <Image src='/img/me/headshot.jpg' alt={`Photo of ${profile.name}`} width={80} height={80} priority className='h-16 w-16 rounded-full object-cover md:h-20 md:w-20' />
        <div>
          <p className='font-semibold'>{profile.name}</p>
          <p className='text-sm text-gray-600'>
            {profile.role} · {profile.location}
          </p>
        </div>
      </div>
      <h1 className='mt-8 max-w-3xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl md:leading-[1.1]'>{profile.headline}</h1>
      <p className='mt-5 max-w-2xl text-lg leading-relaxed text-gray-600'>{profile.intro}</p>
      <div className='mt-8 flex flex-wrap gap-3'>
        <a href={`mailto:${profile.email}`} className='btn-dark'>
          Email me
        </a>
        <a href={cvs[0].href} download className='btn-light'>
          Download CV
        </a>
        <a href={profile.socials[0].href} target='_blank' rel='noreferrer' className='btn-light'>
          GitHub
        </a>
        <a href={profile.socials[1].href} target='_blank' rel='noreferrer' className='btn-light'>
          LinkedIn
        </a>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id='work' className='border-t border-gray-200 bg-gray-50'>
      <div className='container py-16 md:py-20'>
        <h2 className='h-section'>Work</h2>
        <p className='mt-2 text-gray-600'>Products I’ve built and shipped. Screenshots are from the live apps and websites.</p>

        <div className='mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2'>
          {projects.map((p, i) => (
            <article key={p.slug}>
              <Link href={`/work/${p.slug}`} aria-label={`${p.name} case study`} className='block transition-opacity hover:opacity-90'>
                <ProjectShot project={p} priority={i < 2} />
              </Link>
              <div className='mt-4 flex items-baseline justify-between gap-4'>
                <h3 className='text-lg font-semibold'>
                  <Link href={`/work/${p.slug}`} className='hover:underline'>
                    {p.name}
                  </Link>
                </h3>
                <span className='shrink-0 text-sm text-gray-500'>{p.year}</span>
              </div>
              <p className='text-sm text-gray-500'>{p.kind}</p>
              <p className='mt-2 leading-relaxed text-gray-700'>{p.summary}</p>
              <ul className='mt-3 flex flex-wrap gap-1.5'>
                {p.stack.slice(0, 5).map((s) => (
                  <li key={s} className='tag'>{s}</li>
                ))}
              </ul>
              <div className='mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm'>
                <Link href={`/work/${p.slug}`} className='link'>
                  Read more
                </Link>
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target='_blank' rel='noreferrer' className='link'>
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <h3 className='mt-16 font-semibold'>Other projects</h3>
        <ul className='mt-3 divide-y divide-gray-200 border-y border-gray-200'>
          {otherProjects.map((o) => (
            <li key={o.name} className='flex flex-wrap items-baseline justify-between gap-2 py-3 text-sm'>
              <span>
                <a href={o.href} target='_blank' rel='noreferrer' className='font-medium hover:underline'>
                  {o.name} ↗
                </a>
                <span className='text-gray-600'> · {o.note}</span>
              </span>
              <span className='text-gray-500'>{o.stack}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id='about' className='container py-16 md:py-20'>
      <h2 className='h-section'>About</h2>
      <div className='mt-8 grid gap-10 md:grid-cols-[220px_1fr] md:gap-8'>
        <dl className='space-y-4 text-sm'>
          {profile.facts.map((f) => (
            <div key={f.label}>
              <dt className='text-gray-500'>{f.label}</dt>
              <dd className='font-medium text-gray-900'>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className='max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700'>
          {profile.about.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id='experience' className='border-t border-gray-200'>
      <div className='container py-16 md:py-20'>
      <h2 className='h-section'>Experience</h2>
      <ol className='mt-8 space-y-10'>
        {experience.map((job) => (
          <li key={job.company} className='grid gap-2 md:grid-cols-[220px_1fr] md:gap-8'>
            <p className='text-sm text-gray-500 md:pt-0.5'>{job.period}</p>
            <div>
              <h3 className='font-semibold'>
                {job.role}, {job.company}
              </h3>
              <p className='text-sm text-gray-500'>{job.place}</p>
              <ul className='mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-gray-700 marker:text-gray-400'>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h2 className='h-section mt-16'>Education</h2>
      <ul className='mt-6 space-y-4'>
        {education.map((e) => (
          <li key={e.title} className='grid gap-1 md:grid-cols-[220px_1fr] md:gap-8'>
            <p className='text-sm text-gray-500'>{e.period}</p>
            <div>
              <h3 className='font-semibold'>{e.title}</h3>
              <p className='text-sm text-gray-600'>{e.place}</p>
            </div>
          </li>
        ))}
      </ul>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className='border-t border-gray-200'>
      <div className='container py-16 md:py-20'>
        <h2 className='h-section'>Skills</h2>
        <dl className='mt-8 space-y-5'>
          {skills.map((g) => (
            <div key={g.group} className='grid gap-1 md:grid-cols-[220px_1fr] md:gap-8'>
              <dt className='font-semibold'>{g.group}</dt>
              <dd>
                <ul className='flex flex-wrap gap-1.5'>
                  {g.items.map((s) => (
                    <li key={s} className='tag text-sm'>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id='contact' className='border-t border-gray-200 bg-gray-50'>
      <div className='container py-16 md:py-20'>
        <h2 className='h-section'>Contact</h2>
        <p className='mt-3 max-w-xl text-gray-700'>I’m open to full-time roles and contract work. The fastest way to reach me is email.</p>
        <a href={`mailto:${profile.email}`} className='mt-4 inline-block break-all text-lg font-medium text-blue-700 hover:underline'>
          {profile.email}
        </a>
        <div className='mt-8 flex flex-wrap gap-3'>
          {cvs.map((c) => (
            <a key={c.href} href={c.href} download className='btn-light'>
              {c.label} (PDF)
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
