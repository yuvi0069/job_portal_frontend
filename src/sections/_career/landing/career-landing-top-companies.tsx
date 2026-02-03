import Marquee from 'react-fast-marquee';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Image } from 'src/components/image';
import Link from '@mui/material/Link';
import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { Container } from '@mui/system';

type Props = {
  companies: any;
};

export function CareerLandingTopCompanies({ companies }: Props) {
  return (
    <Box component="section" sx={{ pt: { xs: 10, md: 15 }, bgcolor: 'background.neutral' }}>
      <Container>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Top Companies
        </Typography>

        <Box sx={{ mt: 5,mb:8 }}>
          <Marquee gradient={false} speed={50}>
            {companies?.topCompanies?.map((company: any) => (
              <CompanyItem key={company.client_user_uuid} company={company} url={companies?.env} />
            ))}
          </Marquee>
        </Box>
      </Container>
    </Box>
  );
}

type CompanyItemProps = {
  company: any;
  url: string;
};

function CompanyItem({ company, url }: CompanyItemProps) {
  return (
    <Link
      component={RouterLink}
      href={paths.companyProfile(company?.client_user_uuid)}
      color="inherit"
      underline="none"
    >
      <Box sx={{ p: 3, mx: 4, width: 151, textAlign: 'center', cursor: 'pointer' }}>
        <Image
          alt={company.company_name}
          src={url + company.company_logo}
          sx={{
            // width: 86,
            maxHeight: '100%',
            borderRadius: 1,
            objectFit: 'contain',
          }}
        />

        {/* <Typography variant="subtitle2" sx={{ mt: 2 }}>
          {company?.company_name}
        </Typography> */}
      </Box>
    </Link>
  );
}
