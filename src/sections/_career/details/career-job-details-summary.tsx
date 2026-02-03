import type { IJobProps } from 'src/types/job';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

import { Map } from 'src/components/map';
import { Iconify } from 'src/components/iconify';
import { Markdown } from 'src/components/markdown';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  // content: IJobProps['content'];
  // skills: IJobProps['skills'];
  // benefits: IJobProps['benefits'];
  // locationMap: IJobProps['locationMap'];
  data: any;
};
// const CONTENT = `
// <h5>Job description</h5>
// <p>We are looking for a highly motivated Salon Manager to oversee our salon operations and ensure outstanding service and team management. The ideal candidate will have a strong background in salon or spa management, excellent organizational skills, and a passion for client satisfaction. This role requires a proactive leader who can foster a positive environment for both clients and staff, drive revenue, and maintain the highest standards of service.</p>

// <h5>Key responsibilities</h5>
// <ul>
//   <li>Team Leadership: Recruit, mentor, and supervise a team of stylists, estheticians, and other salon professionals, ensuring they perform to their fullest potential.</li>
//   <li>Client Satisfaction: Maintain a high level of client satisfaction by delivering exceptional customer service, handling any complaints professionally, and building client loyalty.</li>
//   <li>Operational Excellence: Manage day-to-day operations, including scheduling, service delivery, and maintaining an organized and efficient salon space.</li>
//   <li>Sales and Profit Growth: Develop and implement sales strategies, promotional events, and loyalty programs to drive revenue and grow our client base.</li>
//   <li>Inventory Management: Oversee ordering and stocking of products, ensuring proper inventory levels and cost management.</li>
//   <li>Compliance & Safety: Ensure the salon complies with all health and safety regulations, including proper sanitization of equipment and adherence to health guidelines.</li>
// </ul>

// <h5>Why you'll love working here</h5>
// <ul>
//   <li>Creative Environment: Work in a stylish, vibrant salon with a team that values creativity and innovation.</li>
//   <li>Career Development: Opportunities for professional growth and continuous training.</li>
//   <li>Team-Oriented Culture: Join a supportive and collaborative team where everyone’s contribution is valued.</li>
//   <li>Employee Discounts: Enjoy discounts on our salon services and retail products.</li>
// </ul>
// `;

const CONTENT = `
<h5>Why you'll love working here</h5>
<ul>
  <li>Creative Environment: Work in a stylish, vibrant salon with a team that values creativity and innovation.</li>
  <li>Career Development: Opportunities for professional growth and continuous training.</li>
  <li>Team-Oriented Culture: Join a supportive and collaborative team where everyone’s contribution is valued.</li>
  <li>Employee Discounts: Enjoy discounts on our salon services and retail products.</li>
</ul>
`;
const skills = [
  `Hair Styling & Hair Care`,
  `Makeup & Bridal Services`,
  `Nail Art & Manicure`,
  `Massage & Spa Therapy`,
  `Beauty & Skincare`,
  `Salon Management & Administration`,
  `Health & Wellness`,
  `Sales & Product Specialist`,
  `Training & Education (Cosmetology)`,
  `Customer Service & Reception`,
];

const benefits = [
  'Free parking',
  'Bonus commission',
  'Travel',
  'Device support',
  'Health care',
  'Training',
  'Retirement plans',
  'Flexible work schedule',
];
export function CareerJobDetailsSummary({
  sx,
  data,
  // content,
  // skills,
  // benefits,
  // locationMap,
  ...other
}: Props) {
  return (
    <Box gap={4} display="flex" flexDirection="column" sx={sx} {...other}>
      <Typography component="h6" variant="h5" sx={{ mt:3 }}>
        Job description
      </Typography>
      <Markdown content={data?.job_description} />
      {/* <Markdown content={CONTENT} /> */}

      <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Categories
        </Typography>
        <Box gap={1} display="flex" flexWrap="wrap">
          {Array.isArray(data?.categories) && data.categories.map((categorie: any) => (
            <Chip key={categorie} label={categorie} size="small" variant="soft" onClick={() => { }} />
          ))}
        </Box>
      </div>

      <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Job skills
        </Typography>
        <Box gap={1} display="flex" flexWrap="wrap">
          {Array.isArray(data?.skills) && data.skills.map((skill: any) => (
            <Chip key={skill} label={skill} size="small" variant="soft" onClick={() => { }} />
          ))}
        </Box>
      </div>

      <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Language
        </Typography>
        <Box gap={1} display="flex" flexWrap="wrap">
          {Array.isArray(data?.languages) && data.languages.map((language: any) => (
            <Chip key={language} label={language} size="small" variant="soft" onClick={() => { }} />
          ))}
        </Box>
      </div>

      <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Other benefits
        </Typography>
        <Box
          rowGap={2}
          columnGap={3}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          {Array.isArray(data?.benefits) && data?.benefits.map((benefit: any) => (
            <Box
              key={benefit}
              gap={1.5}
              display="flex"
              alignItems="center"
              sx={{ typography: 'body2' }}
            >
              <Iconify
                width={24}
                icon={
                  (benefit === 'Incentives' && 'carbon:gift') ||
                  (benefit === 'Accommodation' && 'solar:home-2-outline') ||
                  (benefit === 'Food' && 'carbon:restaurant') ||
                  (benefit === 'Transportation' && 'solar:bus-outline') ||
                  'carbon:direct-link'
                }
                sx={{ color: 'primary.main' }}
              />
              {benefit}
            </Box>
          ))}
        </Box>
      </div>

      {/* <div>
        <Typography component="h6" variant="h5" sx={{ mb: 3 }}>
          Location
        </Typography>
        <Map locations={locationMap} sx={{ borderRadius: 2 }} />
      </div> */}
    </Box>
  );
}
