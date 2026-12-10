import Link from 'next/link'
import { profile, experience, projects, skills, education, cvs } from '@/lib/data'
import PrintButton from '@/components/PrintButton'

export const metadata = { title: 'Resume', description: `Resume of ${profile.name}, ${profile.role}.` }

export default function Resume() {
  return (
    <div className='container max-w-3xl py-10 print:max-w-none print:py-0'>
      <div className='no-print mb-10 flex flex-wrap gap-2'>
        {cvs.map((c) => (
          <a key={c.href} href={c.href} download className='btn-light'>
            {c.label} (PDF)
          </a>
        ))}
        <PrintButton />
      </div>

      <header>
        <h1 className='text-3xl font-semibold tracking-tight'>{profile.name}</h1>
        <p className='mt-1 text-gray-700'>{profile.role}</p>
        <p className='mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600'>
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`} className='link'>{profile.email}</a>
          <a href='https://github.com/OLUMZYXX' className='link'>github.com/OLUMZYXX</a>
          <a href='https://www.linkedin.com/in/akinwumi-olumide' className='link'>linkedin.com/in/akinwumi-olumide</a>
        </p>
      </header>

      <Block title='Summary'>
        <p className='leading-relaxed text-gray-700'>{profile.intro}</p>
      </Block>

      <Block title='Experience'>
        <div className='space-y-6'>
          {experience.map((job) => (
            <div key={job.company} className='break-inside-avoid'>
              <div className='flex flex-wrap justify-between gap-2'>
                <h3 className='font-semibold'>
                  {job.role}, {job.company}
                </h3>
                <span className='text-sm text-gray-500'>{job.period}</span>
              </div>
              <ul className='mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700'>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title='Projects'>
        <div className='space-y-4'>
          {projects.map((p) => (
            <div key={p.slug} className='break-inside-avoid'>
              <div className='flex flex-wrap justify-between gap-2'>
                <h3 className='font-semibold'>
                  <Link href={`/work/${p.slug}`} className='hover:underline'>{p.name}</Link>
                  <span className='font-normal text-gray-600'> · {p.kind}</span>
                </h3>
                <span className='text-sm text-gray-500'>{p.year}</span>
              </div>
              <p className='mt-1 text-sm leading-relaxed text-gray-700'>{p.summary}</p>
              <p className='mt-1 text-xs text-gray-500'>{p.stack.join(', ')}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title='Skills'>
        <dl className='space-y-1.5 text-sm'>
          {skills.map((g) => (
            <div key={g.group} className='grid gap-1 sm:grid-cols-[7rem_1fr]'>
              <dt className='font-semibold'>{g.group}</dt>
              <dd className='text-gray-700'>{g.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title='Education'>
        <ul className='space-y-2 text-sm'>
          {education.map((e) => (
            <li key={e.title} className='flex flex-wrap justify-between gap-2'>
              <span>
                <span className='font-semibold'>{e.title}</span> · <span className='text-gray-700'>{e.place}</span>
              </span>
              <span className='text-gray-500'>{e.period}</span>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  )
}

function Block({ title, children }) {
  return (
    <section className='mt-8 border-t border-gray-200 pt-6'>
      <h2 className='mb-4 text-sm font-semibold uppercase text-gray-500'>{title}</h2>
      {children}
    </section>
  )
}
