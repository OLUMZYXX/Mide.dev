import { profile } from '@/lib/data'

export default function Footer() {
  return (
    <footer className='no-print border-t border-gray-200'>
      <div className='container flex flex-col gap-3 py-8 text-sm text-gray-500 md:flex-row md:justify-between'>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className='flex gap-5'>
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target='_blank' rel='noreferrer' className='hover:text-gray-900'>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
