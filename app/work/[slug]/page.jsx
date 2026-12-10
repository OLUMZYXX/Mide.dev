import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ProjectShot from '@/components/ProjectShot'
import { projects } from '@/lib/data'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug)
  return p ? { title: p.name, description: p.summary } : {}
}

export default function CaseStudy({ params }) {
  const index = projects.findIndex((x) => x.slug === params.slug)
  if (index === -1) notFound()
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const { desktop, mobile } = p.shots

  return (
    <article className='container pb-20 pt-8'>
      <Link href='/#work' className='text-sm text-gray-600 hover:text-gray-900'>
        ← Back to work
      </Link>

      <header className='mt-8 max-w-3xl'>
        <h1 className='text-4xl font-semibold tracking-tight md:text-5xl'>{p.name}</h1>
        <p className='mt-2 text-gray-500'>{p.kind}</p>
        <p className='mt-5 text-lg leading-relaxed text-gray-700'>{p.summary}</p>
      </header>

      <dl className='mt-8 grid grid-cols-2 gap-6 border-y border-gray-200 py-5 text-sm md:grid-cols-4'>
        <Meta label='Role' value={p.role} />
        <Meta label='Year' value={p.year} />
        <Meta label='Status' value={p.status} />
        <div>
          <dt className='text-gray-500'>Links</dt>
          <dd className='mt-1 flex flex-col gap-1'>
            {p.links.length ? (
              p.links.map((l) => (
                <a key={l.href} href={l.href} target='_blank' rel='noreferrer' className='link'>
                  {l.label} ↗
                </a>
              ))
            ) : (
              <span className='text-gray-700'>Not public yet</span>
            )}
          </dd>
        </div>
      </dl>

      <div className='mt-10'>
        <ProjectShot project={p} priority large />
      </div>

      <div className='mt-12 grid gap-10 md:grid-cols-[1fr_280px]'>
        <section>
          <h2 className='text-xl font-semibold'>What I built</h2>
          <ul className='mt-4 list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-gray-400'>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className='text-xl font-semibold'>Tech</h2>
          <ul className='mt-4 flex flex-wrap gap-1.5'>
            {p.stack.map((s) => (
              <li key={s} className='tag'>{s}</li>
            ))}
          </ul>
        </section>
      </div>

      {(desktop && mobile) || p.gallery ? (
        <section className='mt-14' aria-label='Screenshots'>
          <h2 className='text-xl font-semibold'>Screens</h2>
          <div className='mt-5 grid grid-cols-2 gap-5 md:grid-cols-4'>
            {desktop && mobile && (
              <figure className='overflow-hidden rounded-xl border border-gray-200'>
                <Image src={mobile} alt={`${p.name} home page on mobile`} width={600} height={1300} sizes='(min-width: 768px) 25vw, 50vw' className='h-auto w-full' />
              </figure>
            )}
            {p.gallery?.map((g) => (
              <figure key={g.src} className='overflow-hidden rounded-xl border border-gray-200'>
                <Image src={g.src} alt={g.alt} width={g.w} height={g.h} sizes='(min-width: 768px) 25vw, 50vw' className='h-auto w-full' />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <div className='mt-16 flex justify-between border-t border-gray-200 pt-6 text-sm'>
        <Link href='/#work' className='text-gray-600 hover:text-gray-900'>
          All projects
        </Link>
        <Link href={`/work/${next.slug}`} className='font-medium hover:underline'>
          Next: {next.name} →
        </Link>
      </div>
    </article>
  )
}

function Meta({ label, value }) {
  return (
    <div>
      <dt className='text-gray-500'>{label}</dt>
      <dd className='mt-1 text-gray-900'>{value}</dd>
    </div>
  )
}
