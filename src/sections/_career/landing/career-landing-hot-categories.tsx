import type { BoxProps } from '@mui/material/Box';
import type { IJobByCategoryProps, IJobFiltersProps } from 'src/types/job';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';
import { paths } from 'src/routes/paths';
import Link from 'next/link';
import { useSetState } from 'src/hooks/use-set-state';

type Props = BoxProps & {
  categories: IJobByCategoryProps[];
};

export function CareerLandingHotCategories({ categories, sx, ...other }: Props) {
  return (
    <Box
      component="section"
      sx={{
        pt: { xs: 10, md: 15 },
        pb: { xs: 5, md: 5 },
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Typography variant="h2" sx={{ textAlign: 'center' }}>
          Hot categories
        </Typography>

        <Box
          display="grid"
          gap={{ xs: 3, md: 5 }}
          gridTemplateColumns={{
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(4, 1fr)',
          }}
          sx={{ my: { xs: 5, md: 10 } }}
        >
          {categories.map((category) => (
            <CategoryItem key={category.id} category={category} href={paths.jobs} />
          ))}
        </Box>

        {/* <Stack alignItems="center">
          <Button
            color="inherit"
            size="large"
            variant="outlined"
            endIcon={<Iconify icon="solar:alt-arrow-right-outline" />}
          >
            View all
          </Button>
        </Stack> */}
      </Container>
    </Box>
  );
}

type CategoryItemProps = {
  category: IJobByCategoryProps;
  href?: any;
};

type FiltersProps = Partial<IJobFiltersProps>;

function CategoryItem({ category, href }: CategoryItemProps) {
  const filters = useSetState<FiltersProps>({
    keyword: null,
    location: null,
  });

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 1,
        minWidth: 1,
        borderRadius: 2,
        display: 'flex',
        cursor: 'pointer',
        aspectRatio: '1/1',
        textAlign: 'center',
        position: 'relative',
        alignItems: 'center',
        bgcolor: 'transparent',
        flexDirection: 'column',
        justifyContent: 'center',
        transition: (theme) => theme.transitions.create('all'),
        '&:hover': {
          bgcolor: 'background.paper',
          boxShadow: (theme) => theme.customShadows.z24,
          '& .icon': {
            color: 'common.white',
            bgcolor: 'primary.main',
            transition: (theme) => theme.transitions.create('all'),
          },
        },
      }}
    >
      <Box
        className="icon"
        component="span"
        display="flex"
        sx={{ p: 2, mb: 1, borderRadius: '50%' }}
      >
        <SvgColor width={40} src={category.icon} />
      </Box>

      <Link
        href={{
          pathname: paths.jobs,
          query: {
            categories: category.name,
          },
        }}
        style={{
          textDecoration: 'none',
          color: '#551A8B'
        }}
      >

        <Typography variant="h6"  sx={{ px: 3, width: 1, textWrap:'wrap' }}>
          {category.name}
        </Typography>

        {/* <Typography variant="body2" sx={{ mt: 0.5, color: 'text.disabled' }}>
          {category.totalJobs} jobs
        </Typography> */}
      </Link>
    </Paper>
  );
}
