import type { ReactNode } from 'react'
import { faqs } from '../content'
import { DemoForm } from '../components/forms/DemoForm'
import { Donation } from '../components/forms/Donation'
import { Events } from '../components/sections/Events'
import { Gallery } from '../components/sections/Gallery'
import { InfoGrid } from '../components/layout/PageChrome'
import { Icon } from '../lib/icons'
import { ProgramCards } from '../components/sections/ProgramCards'
import { Reports } from '../components/sections/Reports'
import { StoryCards } from '../components/sections/StoryCards'

export const contentPages: Record<string, ReactNode> = {
  about: <InfoGrid items={[
    { title: 'Our Story & Mission', description: 'See why Aangan starts by listening and builds programs with local partners.', to: 'mission', cta: 'Read our story', icon: 'leaf' },
    { title: 'Our Team', description: 'Meet the sample team guiding community partnerships and delivery.', to: 'team', cta: 'Meet the team', icon: 'people' },
    { title: 'Transparency & Reports', description: 'Explore sample impact and financial reports.', to: 'transparency', cta: 'View reports', icon: 'book' },
  ]} />,
  mission: <InfoGrid items={[
    { title: 'Our beginnings', description: 'In our fictional story, Aangan began in 2014 with one neighborhood reading circle. The families who joined helped identify where better access to health services and skills training could also make a difference.', icon: 'book' },
    { title: 'Our mission', description: 'To work alongside communities so that children can learn, families can access basic healthcare, women can choose how to earn a living, and local green spaces can thrive.', icon: 'heart' },
    { title: 'Our approach', description: 'Listen first, plan with local partners, and review what changed together. Communities help decide what success looks like.', icon: 'leaf' },
  ]} />,
  team: <InfoGrid items={[
    { title: 'Meera Deshmukh', description: 'Executive Director · Guides strategy and local partnerships, with a focus on bringing community feedback into funding decisions.', icon: 'people' },
    { title: 'Arjun Rao', description: 'Programs Lead · Coordinates education and healthcare delivery with facilitators and providers.', icon: 'people' },
    { title: 'Farah Khan', description: 'Community Partnerships Lead · Works with women-led groups and helps design practical livelihood workshops.', icon: 'people' },
    { title: 'Devika Patil', description: 'Environment Coordinator · Supports tree stewardship, waste workshops, and local volunteers.', icon: 'people' },
    { title: 'Nikhil Joshi', description: 'Finance & Operations Lead · Oversees budgets, reporting, and operational planning.', icon: 'people' },
    { title: 'Ananya Sen', description: 'Volunteer Coordinator · Supports onboarding and matches volunteers with community events.', icon: 'people' },
  ]} />,
  programs: <ProgramCards />,
  'get-involved': <InfoGrid items={[
    { title: 'Volunteer your time', description: 'Help with reading sessions, outreach, events, and community activities.', to: 'volunteer', cta: 'Try volunteer registration', icon: 'people' },
    { title: 'Support a program', description: 'See how one-time and monthly giving could work using a sample donation.', to: 'donate', cta: 'Explore sample donations', icon: 'heart' },
    { title: 'Join a campaign', description: 'Browse sample community events and find an activity that interests you.', to: 'events', cta: 'View upcoming events', icon: 'calendar' },
    { title: 'Become a partner', description: 'Explore a conversation about community outreach, skills, or resources.', to: 'contact', cta: 'Get in touch', icon: 'mail' },
  ]} />,
  volunteer: <DemoForm volunteer />,
  donate: <Donation />,
  events: <Events />,
  news: <StoryCards />,
  gallery: <Gallery />,
  transparency: <Reports />,
  faq: <div className="grid max-w-3xl gap-3">{faqs.map(([q, a]) => <details key={q} className="group rounded-2xl border border-line bg-white px-5 transition-[border-color,box-shadow] open:border-forest/40 open:shadow-soft"><summary className="flex min-h-12 items-center justify-between gap-4 py-3.5 font-bold text-forest">{q}<span className="faq-plus grid size-8 shrink-0 place-items-center rounded-full bg-[#e9efdc] text-forest transition-[background-color,color,transform] duration-300 group-hover:bg-forest group-hover:text-lime"><Icon name="plus" size={15} /></span></summary><p className="pb-5 leading-7 text-muted">{a}</p></details>)}</div>,
  contact: <DemoForm />,
  privacy: <InfoGrid items={[
    { title: 'Form information', description: 'Please use fictional details. Forms run in the browser and do not transmit entries, write them to storage, or share them with staff.' },
    { title: 'External resources', description: 'The demo loads typography from Google Fonts. The hosting platform may handle ordinary request logs as described by its own privacy terms.' },
    { title: 'Payments and tracking', description: 'Checkout is handled by Razorpay in test mode on their own page; card details are never entered on this site. The demo does not install analytics or tracking cookies.' },
  ]} />,
  terms: <InfoGrid items={[
    { title: 'Demonstration only', description: 'Aangan is fictional. Its people, statistics, reports, and events illustrate website capabilities and should not be treated as real commitments or official records.' },
    { title: 'Donations and registrations', description: 'Gifts complete in Razorpay test mode and never move real funds or create subscriptions. Volunteer and contact forms do not send messages or reserve places.' },
    { title: 'Production use', description: 'Before using this template for a real NGO, replace sample material with verified content and publish approved policies and operational details.' },
  ]} />,
}
