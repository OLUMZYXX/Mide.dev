import Image from 'next/image'

// Real screenshots of each product: desktop page with the phone view beside it,
// or phone screens only for mobile apps.
export default function ProjectShot({ project, priority = false, large = false }) {
  const { desktop, mobile, phones } = project.shots
  const box = `relative overflow-hidden rounded-xl border border-gray-200 bg-gray-100 ${large ? 'aspect-[16/9]' : 'aspect-[16/10]'}`

  if (desktop) {
    return (
      <div className={box}>
        <Image
          src={desktop}
          alt={`${project.name} home page`}
          fill
          priority={priority}
          sizes={large ? '(min-width: 1120px) 1060px, 100vw' : '(min-width: 768px) 520px, 100vw'}
          className='object-cover object-top'
        />
        {mobile && (
          <div className='absolute bottom-[-18%] right-[5%] w-[20%] overflow-hidden rounded-[10%/5%] border-4 border-gray-900 bg-gray-900 shadow-xl'>
            <Image src={mobile} alt={`${project.name} on mobile`} width={390} height={844} sizes='200px' className='h-auto w-full' />
          </div>
        )}
      </div>
    )
  }

  const screens = phones || [mobile]
  return (
    <div className={`${box} flex items-start justify-center gap-[5%] pt-[6%]`} style={project.shots.tint ? { background: project.shots.tint } : undefined}>
      {screens.map((src) => (
        <div key={src} className={`overflow-hidden shadow-xl ${phones ? 'rounded-lg' : 'rounded-[10%/5%] border-4 border-gray-900 bg-gray-900'} ${large ? 'w-[24%]' : 'w-[34%]'}`}>
          <Image src={src} alt={`${project.name} app screen`} width={600} height={1300} priority={priority} sizes='300px' className='h-auto w-full' />
        </div>
      ))}
    </div>
  )
}
