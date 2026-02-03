import dayjs from 'dayjs';

import { fAdd } from 'src/utils/format-time';

import { CONFIG } from 'src/config-global';
import { countries } from 'src/assets/data';

import { _mock } from './_mock';
import { _tags } from './assets';
const CONTENT = `
<h5>Job description</h5>
<p>We are looking for a highly motivated Salon Manager to oversee our salon operations and ensure outstanding service and team management. The ideal candidate will have a strong background in salon or spa management, excellent organizational skills, and a passion for client satisfaction. This role requires a proactive leader who can foster a positive environment for both clients and staff, drive revenue, and maintain the highest standards of service.</p>

<h5>Key responsibilities</h5>
<ul>
  <li>Team Leadership: Recruit, mentor, and supervise a team of stylists, estheticians, and other salon professionals, ensuring they perform to their fullest potential.</li>
  <li>Client Satisfaction: Maintain a high level of client satisfaction by delivering exceptional customer service, handling any complaints professionally, and building client loyalty.</li>
  <li>Operational Excellence: Manage day-to-day operations, including scheduling, service delivery, and maintaining an organized and efficient salon space.</li>
  <li>Sales and Profit Growth: Develop and implement sales strategies, promotional events, and loyalty programs to drive revenue and grow our client base.</li>
  <li>Inventory Management: Oversee ordering and stocking of products, ensuring proper inventory levels and cost management.</li>
  <li>Compliance & Safety: Ensure the salon complies with all health and safety regulations, including proper sanitization of equipment and adherence to health guidelines.</li>
</ul>

<h5>Why you'll love working here</h5>
<ul>
  <li>Creative Environment: Work in a stylish, vibrant salon with a team that values creativity and innovation.</li>
  <li>Career Development: Opportunities for professional growth and continuous training.</li>
  <li>Team-Oriented Culture: Join a supportive and collaborative team where everyone’s contribution is valued.</li>
  <li>Employee Discounts: Enjoy discounts on our salon services and retail products.</li>
</ul>
`;

export const JOB_BENEFIT_OPTIONS = [
  'Free parking',
  'Bonus commission',
  'Travel',
  'Device support',
  'Health care',
  'Training',
  'Retirement plans',
  'Flexible work schedule',
];

const getLocationMap = (index: number) => [
  {
    id: _mock.id(index),
    email: _mock.email(index),
    address: _mock.fullAddress(index),
    phoneNumber: _mock.phoneNumber(index),
    position: { lat: 33, lng: 65 },
  },
];

const getJobType = (index: number) => {
  if (index % 2) return 'Part time';
  if (index % 4) return 'Freelance';
  return 'Full time';
};

const getJobLevel = (index: number) => {
  if (index % 2) return 'Manager';
  if (index % 4) return 'Intern/student';
  return 'No experience';
};

const getSalary = (index: number) => (index % 1 === 0 ? '18k' : 'Competitive');

const getLocation = (index: number) => countries.map((option) => option.label)[index + 1];

export const _jobs = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  content: CONTENT,
  experience: index + 1,
  category: _tags[index],
  type: getJobType(index),
  salary: getSalary(index),
  skills: _tags.slice(0, 5),
  level: getJobLevel(index),
  slug: _mock.jobTitle(index),
  location: getLocation(index),
  benefits: JOB_BENEFIT_OPTIONS,
  urgent: [1, 3].includes(index),
  favorited: [2, 4].includes(index),
  deadline: fAdd({ months: index }),
  locationMap: getLocationMap(index),
  createdAt: dayjs(new Date()).format(),
  totalViews: _mock.number.nativeL(index),
  languages: ['Russian', 'Spanish', 'English'],
  status: index % 1 === 0 ? 'Active' : 'Expire',
  company: {
    name: _mock.companyName(index),
    logo: _mock.image.company(index),
  },
  shareLinks: {
    facebook: 'https://facebook.example.com',
    instagram: 'https://instagram.example.com',
    linkedin: 'https://linkedin.example.com',
    twitter: 'https://twitter.example.com',
  },
}));

export const _jobsByCompanies = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  name: _mock.companyName(index),
  logo: _mock.image.company(index),
  totalJobs: 101 + index,
}));

const ICONS = [
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-one.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-seven.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-six.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-four.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-five.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-three.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-two.svg`,
  `${CONFIG.assetsDir}/assets/icons/solid-64/ic-eight.svg`,
];

export const _jobsByCategories = [...Array(8)].map((_, index) => ({
  id: _mock.id(index),
  icon: ICONS[index],
  name: [
    `Hair Styling & Hair Care`,
    `Nail Art & Manicure`,
    `Beauty & Skincare`,
    `Massage & Spa Therapy`,
    `Makeup & Bridal Services`,
    `Sales & Product Specialist`,
    `Health & Wellness`,
    `Reception & Customer Service`,
    `Salon Management & Administration`,
    `Training & Education (Cosmetology)`,
  ][index],
  totalJobs: _mock.number.nativeM(index),
}));

export const _jobsByCountries = [...Array(12)].map((_, index) => ({
  id: _mock.id(index),
  coverUrl: _mock.image.travel(index),
  totalJobs: _mock.number.nativeM(index),
  location: countries.map((option) => option.label)[index + 1],
}));
