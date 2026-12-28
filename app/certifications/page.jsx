import Image from 'next/image'
import Link from 'next/link'
import { certificateData } from '@/assets/assets'
import verifyBadge from '@/assets/verifybadge.png'
import { cleanSiteUrl } from '@/app/site-url'

export const metadata = {
  title: "Certifications",
  description: "View Muhammad Azan Ali's verified credentials in full-stack web development, Node.js, AI, Docker, SQL, and algorithms.",
  alternates: {
    canonical: `${cleanSiteUrl}/certifications`,
  },
  openGraph: {
    title: "Verified Certifications | Muhammad Azan Ali",
    description: "Explore the professional certifications and credentials of Muhammad Azan Ali.",
    url: `${cleanSiteUrl}/certifications`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Muhammad Azan Ali Certifications" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Verified Certifications | Muhammad Azan Ali",
    description: "Explore the professional certifications and credentials of Muhammad Azan Ali.",
  },
  robots: { index: true, follow: true },
};

export default function CertificationsPage() {
  const certificationsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Muhammad Azan Ali Certifications",
    itemListElement: certificateData.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.title,
      description: `Issued by ${item.issuer} on ${item.date}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(certificationsSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main className='min-h-screen bg-white px-[8%] py-10 text-slate-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-zinc-100'>
      <div className='mx-auto max-w-5xl'>
        <header className='flex items-center justify-between gap-6'>
          <Link href='/#top' className='text-3xl font-semibold tracking-tight text-gray-900 dark:text-white'>
            Azan<span className='text-blue-600 dark:text-blue-400'>.</span>
          </Link>
          <Link href='/#top' className='rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-800 transition hover:bg-slate-900 active:bg-slate-900 hover:text-white active:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:active:bg-white dark:hover:text-[#09090b] dark:active:text-[#09090b]'>
            Back to portfolio
          </Link>
        </header>

        <section className='mx-auto max-w-3xl py-20 text-center'>
          <h1 className='mb-6 text-4xl font-bold tracking-tight sm:text-6xl text-slate-900 dark:text-white'>Certifications</h1>
          <div className='mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-transparent bg-white shadow-border dark:bg-[#141417]'>
            <Image src={verifyBadge} alt='Verified' width={48} height={48} className='h-12 w-12 object-contain' />
          </div>
          <p className='mt-8 text-lg font-medium text-blue-600 dark:text-blue-400'>Credentials and learning</p>
          <p className='mt-4 text-lg leading-8 text-slate-600 dark:text-zinc-300'>
            A record of completed courses and continued professional development across full-stack web development, backend engineering, AI, DevOps, databases, and algorithms.
          </p>
        </section>

        <section className='grid gap-6 pb-16 md:grid-cols-2' aria-label='Certificates'>
          {certificateData.map(({ title, issuer, date, image }) => (
            <article key={title} className='group overflow-hidden rounded-2xl border border-transparent bg-white shadow-border transition-all duration-300 hover:-translate-y-1 hover:shadow-border-hover dark:bg-[#141417]'>
              <div className='overflow-hidden border-b border-slate-100 dark:border-white/10'>
                <Image src={image} alt={`${title} certificate issued by ${issuer}`} placeholder='blur' sizes='(max-width: 768px) 100vw, 50vw' className='aspect-14/10 w-full object-cover object-top outline-1 -outline-offset-1 outline-black/10 transition-transform duration-500 group-hover:scale-[1.03] dark:outline-white/10' />
              </div>
              <div className='p-6'>
                <p className='text-sm font-medium text-blue-600 dark:text-blue-400'>{issuer}</p>
                <h2 className='mt-2 text-xl leading-7 text-balance text-slate-900 dark:text-zinc-100 font-semibold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400'>{title}</h2>
                <p className='mt-3 text-sm text-slate-500 dark:text-zinc-400'>Completed {date}</p>
              </div>
            </article>
          ))}
        </section>

        <section className='border-t border-slate-200 py-12 text-center dark:border-white/10'>
          <h2 className='text-2xl text-slate-900 dark:text-white font-semibold tracking-tight'>Looking for project experience?</h2>
          <p className='mx-auto mt-3 max-w-lg text-pretty text-slate-600 dark:text-zinc-300'>
            Explore the work behind the skills or get in touch to discuss a web, API, or mobile project.
          </p>
          <div className='mt-6 flex flex-wrap justify-center gap-4'>
            <Link href='/#work' className='rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-[#09090b] dark:hover:bg-zinc-200'>
              View my work
            </Link>
            <a href='mailto:work.azan.dev@gmail.com' className='rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-900 hover:text-white dark:border-white/20 dark:text-zinc-200 dark:hover:bg-white dark:hover:text-[#09090b]'>
              Contact me
            </a>
          </div>
        </section>
      </div>
    </main>
    </>
  )
}

