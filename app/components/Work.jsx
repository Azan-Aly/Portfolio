import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { workData } from '@/assets/assets'

const Work = () => {
  return (
    <section
      id='work'
      className='mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 sm:px-8 lg:px-10 dark:text-white'
    >
      <div className='mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-8'>
        <h2 className='text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-[42px] lg:leading-tight'>
          Projects &amp; Deployments
        </h2>
        <p className='max-w-md text-sm leading-6 text-slate-500 dark:text-slate-300 sm:text-[15px]'>
          Production web applications and full-stack platforms engineered, configured, and deployed end-to-end.
        </p>
      </div>

      <div className='grid grid-cols-1 gap-7 md:grid-cols-2'>
        {workData.map(
          (
            {
              slug,
              title,
              category,
              status = 'Live',
              cardTags,
              techStack,
              description,
              longDescription,
              bgImage,
              projectUrl,
              secondaryUrl,
              secondaryLabel,
            },
            index
          ) => {
            const tags = (cardTags?.length ? cardTags : techStack || []).slice(0, 4)
            const cardNumber = String(index + 1).padStart(2, '0')

            return (
              <article
                key={slug || title}
                className='group flex flex-col overflow-hidden rounded-[22px] border border-transparent bg-white shadow-border transition-all duration-300 hover:-translate-y-1 hover:shadow-border-hover dark:bg-[#141417]'
              >
                <div className='relative aspect-16/9 w-full overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-white/10 dark:bg-[#1b1b20]'>
                  <Link href={`/work/${slug}`} aria-label={`View details for ${title}`} className='relative block h-full w-full'>
                    <Image
                      src={bgImage}
                      alt={title}
                      fill
                      placeholder='blur'
                      sizes='(max-width: 768px) 100vw, 50vw'
                      className='object-cover object-top outline-1 -outline-offset-1 outline-black/10 transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:outline-white/10'
                    />
                  </Link>

                  <div className='pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-transparent bg-white/95 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-md ring-1 ring-slate-900/5 dark:bg-[#09090b]/85 dark:text-zinc-300 dark:ring-white/10'>
                    <span className='tabular-nums text-slate-500 dark:text-slate-400'>#{cardNumber}</span>
                    <span className='inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200'>
                      <span className='h-1.5 w-1.5 rounded-full bg-emerald-500' aria-hidden='true' />
                      {status}
                    </span>
                  </div>

                  <div className='absolute right-3.5 top-3.5 flex items-center gap-2'>
                    {secondaryUrl && secondaryLabel && (
                      <a
                        href={secondaryUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1 rounded-full border border-transparent bg-white/95 ps-3 pe-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm backdrop-blur-md ring-1 ring-slate-900/5 transition-colors hover:bg-slate-900 hover:text-white dark:bg-[#09090b]/85 dark:text-zinc-100 dark:ring-white/10 dark:hover:bg-white dark:hover:text-zinc-900'
                      >
                        {secondaryLabel}
                        <svg
                          className='h-3 w-3'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          aria-hidden='true'
                        >
                          <line x1='7' y1='17' x2='17' y2='7' vectorEffect='non-scaling-stroke' />
                          <polyline points='7 7 17 7 17 17' vectorEffect='non-scaling-stroke' />
                        </svg>
                      </a>
                    )}
                    {projectUrl && (
                      <a
                        href={projectUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label={`Open live ${title} project`}
                        className='flex h-8 w-8 items-center justify-center rounded-full border border-transparent bg-white/95 text-slate-700 shadow-sm backdrop-blur-md ring-1 ring-slate-900/5 transition-all hover:bg-slate-900 hover:text-white dark:bg-[#09090b]/85 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-white dark:hover:text-zinc-900'
                      >
                        <svg
                          className='h-3.5 w-3.5'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          aria-hidden='true'
                        >
                          <line x1='7' y1='17' x2='17' y2='7' vectorEffect='non-scaling-stroke' />
                          <polyline points='7 7 17 7 17 17' vectorEffect='non-scaling-stroke' />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <div className='flex flex-1 flex-col p-6'>
                  {tags.length > 0 && (
                    <div className='mb-4 flex flex-wrap gap-2'>
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className='rounded-md border border-transparent bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-inset ring-slate-200/70 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10'
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h3 className='text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-[22px]'>
                    <Link
                      href={`/work/${slug}`}
                      className='transition-colors hover:text-blue-600 dark:hover:text-blue-400'
                    >
                      {title}
                    </Link>
                  </h3>

                  <p className='mt-2 line-clamp-2 text-sm leading-6 text-slate-500 dark:text-slate-300'>
                    {longDescription || description}
                  </p>

                  <div className='mt-auto flex items-center justify-between gap-4 pt-6'>
                    <Link
                      href={`/work/${slug}`}
                      className='group/link inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 sm:text-[13px]'
                    >
                      <span>View Project Details</span>
                      <svg
                        className='h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5'
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        aria-hidden='true'
                      >
                        <polyline points='9 18 15 12 9 6' vectorEffect='non-scaling-stroke' />
                      </svg>
                    </Link>
                    {category && (
                      <span className='text-right text-xs font-medium text-slate-500 dark:text-slate-400'>
                        {category}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          }
        )}
      </div>
    </section>
  )
}

export default Work
