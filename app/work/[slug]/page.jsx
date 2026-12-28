import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { workData } from '@/assets/assets'
import { cleanSiteUrl } from '@/app/site-url'

export function generateStaticParams() {
  return workData.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = workData.find((item) => item.slug === slug)
  if (!project) return {}

  return {
    title: `${project.title} | Projects`,
    description: project.longDescription,
    alternates: {
      canonical: `${cleanSiteUrl}/work/${slug}`,
    },
    openGraph: {
      title: `${project.title} | Muhammad Azan Ali`,
      description: project.longDescription,
      url: `${cleanSiteUrl}/work/${slug}`,
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Muhammad Azan Ali`,
      description: project.longDescription,
    },
  }
}

export default async function ProjectDetails({ params }) {
  const { slug } = await params
  const project = workData.find((item) => item.slug === slug)
  if (!project) {
    notFound()
  }

  const { title, description, longDescription, techStack, features, projectUrl, screenshots } = project

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: title,
    description: longDescription,
    programmingLanguage: techStack,
    ...(projectUrl ? { codeRepository: projectUrl } : {}),
    author: {
      "@type": "Person",
      name: "Muhammad Azan Ali",
      url: cleanSiteUrl,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className='min-h-screen bg-white px-6 py-10 text-slate-800 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100 md:px-12 lg:px-20'>
      <div className='mx-auto max-w-6xl'>
        <Link href='/#work' className='inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300'>
          <span aria-hidden='true'>←</span> Back to work
        </Link>

        <section className='mt-12 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end'>
          <div>
            <p className='mb-3 text-sm font-medium text-slate-500 dark:text-zinc-400'>{description}</p>
            <h1 className='max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white md:text-6xl'>{title}</h1>
            <p className='mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-zinc-300'>{longDescription}</p>
            {projectUrl && (
              <a href={projectUrl} target='_blank' rel='noopener noreferrer' className='mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#09090b] dark:hover:bg-zinc-200'>
                Open live project <span aria-hidden='true'>↗</span>
              </a>
            )}
          </div>

          <div className='relative aspect-16/10 overflow-hidden rounded-3xl border border-transparent bg-slate-100 shadow-border dark:bg-[#141417]'>
            <Image src={screenshots[0]} alt={`${title} preview`} fill priority placeholder='blur' sizes='(max-width: 1024px) 100vw, 45vw' className='object-cover object-top outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10' />
          </div>
        </section>

        <section className='mt-20 grid gap-10 border-t border-slate-200 pt-10 dark:border-white/10 md:grid-cols-2'>
          <div>
            <h2 className='text-sm font-semibold text-slate-900 dark:text-white'>Technology</h2>
            <div className='mt-5 flex flex-wrap gap-2.5'>
              {techStack.map((technology) => <span key={technology} className='rounded-md border border-transparent bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200/70 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10'>{technology}</span>)}
            </div>
          </div>
          <div>
            <h2 className='text-sm font-semibold text-slate-900 dark:text-white'>Highlights</h2>
            <ul className='mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-zinc-300'>
              {features.map((feature) => <li key={feature} className='flex gap-3'><span className='font-semibold text-blue-600 dark:text-blue-400' aria-hidden='true'>•</span>{feature}</li>)}
            </ul>
          </div>
        </section>

        <section className='mt-20 pb-8'>
          <div className='flex items-end justify-between gap-4'>
            <div>
              <h2 className='text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl'>Project screenshots</h2>
            </div>
            <span className='tabular-nums text-xs font-medium text-slate-500 dark:text-zinc-400'>{screenshots.length.toString().padStart(2, '0')} views</span>
          </div>
          <div className='mt-8 grid gap-5 md:grid-cols-2'>
            {screenshots.map((screenshot, index) => (
              <div key={screenshot.src || index} className='relative aspect-16/10 overflow-hidden rounded-2xl border border-transparent bg-slate-100 shadow-border dark:bg-[#141417]'>
                <Image src={screenshot} alt={`${title} screenshot ${index + 1}`} fill placeholder='blur' sizes='(max-width: 768px) 100vw, 50vw' className='object-cover object-top outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10' />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
    </>
  )
}


