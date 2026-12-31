export const programs = [
  { id: 'education', title: 'Education', image: 'education', icon: 'book', tint: '#e9eddb', alt: 'Schoolchildren raising their hands in class', intro: 'Helping children learn, stay in school, and build a future on their own terms.', detail: 'Local educators run after-school learning circles where children can read, ask questions, and work at their own pace. Families help shape the schedule and choose the support their children need most.', actions: ['After-school learning circles', 'School supplies and reading libraries', 'Mentoring for first-generation learners'], metric: '12,500+', unit: 'children supported' },
  { id: 'healthcare', title: 'Healthcare', image: 'healthcare', icon: 'health', tint: '#f4e5da', alt: 'A healthcare worker examining an older woman in a village clinic', intro: 'Bringing basic healthcare and preventive support closer to underserved families.', detail: 'Our sample health program partners with local providers to host screening days and help residents connect with nearby clinics for follow-up care.', actions: ['Community health camps', 'Preventive health workshops', 'Referral and follow-up support'], metric: '8,200+', unit: 'health consultations' },
  { id: 'women-empowerment', title: 'Women Empowerment', image: 'empowerment', icon: 'people', tint: '#f0e5ed', alt: 'Women sewing together at a community workshop', intro: 'Supporting women with skills, opportunities, and networks to lead change.', detail: 'Women-led groups decide which skills to develop, share what they learn, and connect with local markets. The program pairs practical sessions with continued peer mentoring.', actions: ['Skills and enterprise workshops', 'Peer-led savings groups', 'Market access and mentoring'], metric: '3,600+', unit: 'women supported' },
  { id: 'environment', title: 'Environment & Sustainability', image: 'environment', icon: 'leaf', tint: '#e7eedc', alt: 'Volunteers planting a young tree by hand', intro: 'Building greener, more resilient communities through local climate action.', detail: 'Residents identify where planting and restoration will help most, choose native species with local partners, and plan how to care for each site after planting.', actions: ['Native tree planting and aftercare', 'Waste segregation workshops', 'Community stewardship groups'], metric: '18,000+', unit: 'native trees planted' },
]

export const stats = [
  { icon: 'people', value: '25,000+', label: 'Lives touched' },
  { icon: 'pin', value: '120+', label: 'Communities reached' },
  { icon: 'book', value: '12,500+', label: 'Children educated' },
  { icon: 'heart', value: '850+', label: 'Active volunteers' },
]

export const articles = [
  { id: 'learning-circles', title: 'A little more room to learn', category: 'Education', image: 'education', intro: 'How a village reading circle became a place for children to find their voice.', body: 'The reading circle began with one borrowed room and a small box of books. Children soon started bringing stories of their own, first telling them out loud and later writing them down. The local facilitator now runs two sessions a week and families help keep the books circulating.' },
  { id: 'women-led', title: 'When women learn together', category: 'Livelihoods', image: 'empowerment', intro: 'Meet the women building new livelihoods through a peer-led skills group.', body: 'Participants set their own workshop schedule and take turns teaching one another. Their first shared market stall gave them a chance to learn what customers wanted and decide which products to make next.' },
  { id: 'after-planting', title: 'What happens after planting day?', category: 'Environment', image: 'environment', intro: 'Why patient aftercare matters as much as planting the first sapling.', body: 'Once the planting drive ends, the stewardship team checks each site, records sapling survival, and arranges watering during dry spells. Those observations guide the next season’s planting choices.' },
]

export const eventList = [
  { title: 'Community Green Drive', category: 'Environment', image: 'environment', days: 12, place: 'Pune, Maharashtra', intro: 'Spend a morning planting native saplings with local stewardship groups.' },
  { title: 'Reading Circle Open Day', category: 'Education', image: 'education', days: 27, place: 'Satara, Maharashtra', intro: 'Bring a favorite story and see how our community learning circles work.' },
  { title: 'Village Wellness Camp', category: 'Healthcare', image: 'healthcare', days: 42, place: 'Nashik, Maharashtra', intro: 'Help the welcome team guide families through the community health camp.' },
]

export const voices = [
  { quote: 'The reading circle gave my daughter a place to ask questions — and a reason to keep going to school.', name: 'Sunita Jadhav', role: 'Parent, Satara learning circle' },
  { quote: 'We decide our own workshop topics and our own savings goals. That changes everything.', name: 'Rekha Shinde', role: 'Member, women’s enterprise group' },
  { quote: 'Aftercare volunteers showed us that planting is just the beginning. The trees are thriving because the community stays involved.', name: 'Imran Shaikh', role: 'Stewardship volunteer, Pune' },
]

export const faqs = [
  ['Is Aangan Foundation a real NGO?', 'No. Aangan Foundation is a fictional nonprofit created by SuPav Solutions to demonstrate an NGO website. The names, programs, reports, and results are all illustrative.'],
  ['Can I make a real donation?', 'No. The donation page demonstrates a typical giving flow and opens Razorpay’s test-mode checkout when configured. Test payments never move real money.'],
  ['How do I volunteer?', 'Open Volunteer Registration, choose a program and availability, and try the form. The confirmation is local to this demo and no registration is sent.'],
  ['Can I access financial and impact reports?', 'Yes. Visit Transparency & Annual Reports to read and download sample reports. These files are fictional and are not audited statements.'],
  ['What happens to information entered in the forms?', 'The demo uses the information only in the current browser session to show a confirmation. It does not send submissions to a server or retain them after reload. Use sample information only.'],
]

export const pageMeta: Record<string, [string, string, string]> = {
  about: ['Who we are', 'About Aangan', 'We’re a fictional community-led foundation showing what long-term, locally guided development can look like.'],
  mission: ['Our story & mission', 'Change starts close to home.', 'Aangan means courtyard: a shared space where people gather, listen, and act together.'],
  team: ['Who we are', 'Meet our team', 'The fictional people behind Aangan’s community-first approach.'],
  programs: ['What we do', 'Our programs', 'Four connected areas of work, shaped by the communities that lead them.'],
  impact: ['Our impact', 'Small steps. Lasting change.', 'Explore illustrative outcomes across our four program areas. All figures are sample data.'],
  'get-involved': ['Take action', 'Get involved', 'Give your time, support a program, or join a community event.'],
  volunteer: ['Get involved', 'Volunteer registration', 'Tell us what you’d like to help with and try a sample volunteer application.'],
  donate: ['Give with purpose', 'Make a difference', 'Explore how a contribution could support Aangan’s community programs. Checkout runs in Razorpay test mode.'],
  events: ['Get involved', 'Events & campaigns', 'Explore sample events and find a cause you’d like to support.'],
  news: ['From the field', 'News & stories', 'Read sample stories about the people, partnerships, and everyday work behind the numbers.'],
  gallery: ['From the field', 'Photo gallery', 'A visual introduction to our four program areas. Images are illustrative.'],
  transparency: ['Accountability', 'Transparency & annual reports', 'Explore sample reports and see how an NGO can communicate its work and finances.'],
  faq: ['Good to know', 'Frequently asked questions', 'Answers to common questions about the foundation, volunteering, and this demo.'],
  contact: ['Say hello', 'Contact us', 'Have a question about a program, partnership, or the demo? Try the contact form below.'],
  privacy: ['Site information', 'Privacy policy', 'This sample notice covers how the Aangan frontend demo handles information.'],
  terms: ['Site information', 'Terms & conditions', 'These sample terms explain what the demo is for and how to use it.'],
}
