import { CONFIG } from 'src/config-global';

import { _mock } from './_mock';
export const _testimonials = [...Array(8)].map((_, index) => ({
  id: _mock.id(index),
  name: _mock.fullName(index),
  role: _mock.role(index),
  avatarUrl: _mock.image.avatar(index),
  createdAt: _mock.time(index),
  ratingNumber: 5,
  content:
    'Amazing experience i love it a lot. Thanks to the team that dreams come true, great! I appreciate there attitude and approach.',
}));
export const _socials = [
  { value: 'facebook', label: 'Facebook' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'linkedin', label: 'Linkedin' },
  { value: 'twitter', label: 'Twitter' },
];
export const _offices = ['Mumbai', 'Kerala', 'Indore'].map((country, index) => ({
  country,
  id: _mock.id(index),
  email: _mock.email(index),
  photoUrl: _mock.image.travel(index),
  address: _mock.fullAddress(index),
  phoneNumber: _mock.phoneNumber(index),
  position: [
    { lat: 19.02, lng: 72.51 },
    { lat: 10.16, lng: 76.64 },
    { lat: 22.71, lng: 75.85 },
  ][index],
}));
export const _brands = [
  'naturals',
  'lakme',
  'looks',
  'geetanjali',
  'enrich',
  'bblunt',
  'studio99',
  'greentrends',
  'studio11',
  'beunaturals',
  'cut&style'
].map((brand, index) => ({
  id: _mock.id(index),
  name: brand,
  image: `${CONFIG.assetsDir}/assets/icons/brands/${brand}.svg`,
}));
export const _faqs = [
  'Sed augue ipsum, egestas nec, vestibulum et',
  'alesuada adipiscing, dui vestibulum suscipit nulla quis orci.',
  'Ut varius tincidunt libero',
  'In ut quam vitae odio lacinia tincidunt.',
  'Fusce vel dui Morbi nec metus.',
].map((question, index) => ({
  id: _mock.id(index),
  question,
  answer:
    'Amazing experience i love it a lot. Thanks to the team that dreams come true, great! I appreciate there attitude and approach.',
}));

export const _faqsSupport = [

  {
    "question": "What is TressTalent and how does it work?",
    "answer": "TressTalent is a job portal designed for the salon and beauty industry. It connects salon professionals with employers looking to hire skilled talent such as hairstylists, makeup artists, beauticians, and spa therapists."
  },
  {
    "question": "Is TressTalent free to use for job seekers?",
    "answer": "Yes, job seekers can create a profile, search for jobs, and apply for positions for free."
  },
  {
    "question": "How do I create a profile as a salon professional?",
    "answer": "You can sign up using your email, fill in your professional details, upload your resume, and start applying for jobs."
  },
  {
    "question": "How can salon owners and employers post job vacancies?",
    "answer": "Employers can create an account, post job listings, and manage applications through the employer dashboard."
  },
  {
    "question": "Can I feature my job posting for better visibility?",
    "answer": "Yes, you can choose the Featured Job option while posting or editing a job to get more visibility from job seekers."
  },
  {
    "question": "How secure is my personal information on this portal?",
    "answer": "Your data is encrypted and protected according to the latest security and privacy standards."
  },
  {
    "question": "How can I communicate with potential employers or candidates?",
    "answer": "Our built-in messaging system allows job seekers and employers to communicate directly within the portal."
  },
  {
    "question": "How will I be notified of new job postings or applications?",
    "answer": "You will receive real-time notifications on your dashboard and via email for job updates and applications."
  },
  {
    "question": "Can I manage multiple job applications or postings at once?",
    "answer": "Yes, both job seekers and employers have dashboards to manage multiple applications and job listings efficiently."
  },
  {
    "question": "What types of jobs can I find on this portal?",
    "answer": "You can find jobs for hairstylists, makeup artists, beauty therapists, nail technicians, spa therapists, and other beauty industry professionals."
  },
  {
    "question": "How can I report an issue or get technical support?",
    "answer": "You can contact our support team via the Contact Us page."
  },
  {
    "question": "Can employers search for candidates directly?",
    "answer": "Yes, with our premium plans, employers can access the candidate database and directly connect with potential hires."
  }

].map((item, index) => ({
  id: _mock.id(index),
  question: item.question,
  answer: item.answer,
}));
