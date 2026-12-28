import { serviceData } from '@/assets/assets'
import Link from 'next/link'
import React from 'react'

const serviceIcons = {
    'Full Stack Web Development': (
        <svg className='w-5 h-5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <rect x='3' y='4' width='18' height='16' rx='2' vectorEffect='non-scaling-stroke' />
            <line x1='3' y1='9' x2='21' y2='9' vectorEffect='non-scaling-stroke' />
            <polyline points='10 13 8 15 10 17' vectorEffect='non-scaling-stroke' />
            <polyline points='14 13 16 15 14 17' vectorEffect='non-scaling-stroke' />
        </svg>
    ),
    'Cross-Platform Mobile Apps': (
        <svg className='w-5 h-5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <rect x='6' y='2' width='12' height='20' rx='2.5' vectorEffect='non-scaling-stroke' />
            <line x1='12' y1='18' x2='12.01' y2='18' vectorEffect='non-scaling-stroke' />
        </svg>
    ),
    'API & Backend Engineering': (
        <svg className='w-5 h-5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <rect x='3' y='4' width='18' height='6' rx='1.5' vectorEffect='non-scaling-stroke' />
            <rect x='3' y='14' width='18' height='6' rx='1.5' vectorEffect='non-scaling-stroke' />
            <line x1='7' y1='7' x2='7.01' y2='7' vectorEffect='non-scaling-stroke' />
            <line x1='7' y1='17' x2='7.01' y2='17' vectorEffect='non-scaling-stroke' />
        </svg>
    ),
    'Frontend & UI Engineering': (
        <svg className='w-5 h-5' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            <rect x='3' y='3' width='18' height='18' rx='2' vectorEffect='non-scaling-stroke' />
            <line x1='3' y1='9' x2='21' y2='9' vectorEffect='non-scaling-stroke' />
            <line x1='9' y1='21' x2='9' y2='9' vectorEffect='non-scaling-stroke' />
        </svg>
    ),
};

const Services = () => {
    return (
        <div id='services' className='w-full px-[9%] py-10 scroll-mt-20 dark:text-white'>
            <p className="text-center mb-2 text-lg text-slate-600 dark:text-zinc-400">What I offer</p>
            <h2 className="text-center text-5xl font-semibold tracking-tight dark:text-white">My Services</h2>

            <p className='text-center max-w-xl mx-auto my-8 text-slate-600 dark:text-zinc-300 leading-relaxed'>
                I am a Full-Stack Developer from Pakistan with 2+ years of hands-on experience building scalable applications across internships, remote contracts, and on-site engineering roles.
            </p>

            <div className='gridContainer gap-6 my-10'>
                {serviceData.map(({title, description, link}, index) => (
                    <div key={index} className='flex flex-col justify-between border border-transparent bg-white shadow-border rounded-3xl p-6 hover:shadow-border-hover active:shadow-border-hover hover:bg-zinc-50 active:bg-zinc-50 dark:bg-[#141417] dark:hover:bg-[#18181b] dark:active:bg-[#18181b] hover:-translate-y-1 active:-translate-y-1 transition-all duration-300'>
                        <div>
                            <div className='mb-3 flex items-start gap-2.5'>
                                <span className='mt-0.5 shrink-0 text-blue-600 dark:text-blue-400'>
                                    {serviceIcons[title]}
                                </span>
                                <h3 className='text-lg font-semibold leading-snug text-gray-800 dark:text-zinc-100'>{title}</h3>
                            </div>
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
