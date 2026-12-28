import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Services = () => {
    return (
        <div id='services' className='w-full px-[9%] py-10 scroll-mt-20 dark:text-white'>
            <p className="text-center mb-2 text-lg text-slate-600 dark:text-zinc-400">What I offer</p>
            <h2 className="text-center text-5xl font-semibold tracking-tight dark:text-white">My Services</h2>

            <p className='text-center max-w-xl mx-auto my-8 text-slate-600 dark:text-zinc-300 leading-relaxed'>
                I am a Full-Stack Developer from Pakistan with 2+ years of hands-on experience building scalable applications across internships, remote contracts, and on-site engineering roles.
            </p>

            <div className='gridContainer gap-6 my-10'>
                {serviceData.map(({icon, title, description, link}, index) => (
                    <div key={index} className='select-none flex flex-col justify-between border border-transparent bg-white shadow-border rounded-3xl p-6 hover:shadow-border-hover active:shadow-border-hover hover:bg-zinc-50 active:bg-zinc-50 dark:bg-[#141417] dark:hover:bg-[#18181b] dark:active:bg-[#18181b] hover:-translate-y-1 active:-translate-y-1 transition-all duration-300'>
                        <div>
                            <Image className='w-16 h-16 object-contain' src={icon} alt={title} width={64} height={64} />
                            <h3 className='text-lg font-semibold my-4 text-gray-800 dark:text-zinc-100'>{title}</h3>
                            <p className='text-sm text-gray-600 dark:text-zinc-400 leading-6'>{description}</p>
                        </div>
                        <Link href={link || '#contact'} className='inline-flex items-center gap-2 text-sm mt-6 font-medium text-blue-600 hover:text-blue-700 active:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 dark:active:text-blue-300 transition-colors'>
                            <span>Get in touch</span>
                            <svg className='w-4 h-4' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'><line x1='5' y1='12' x2='19' y2='12' vectorEffect='non-scaling-stroke' /><polyline points='12 5 19 12 12 19' vectorEffect='non-scaling-stroke' /></svg>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Services