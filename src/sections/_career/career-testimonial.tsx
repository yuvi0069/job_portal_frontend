import type { BoxProps } from '@mui/material/Box';
import type { ITestimonialProps } from 'src/types/testimonial';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowBasicButtons,
} from 'src/components/carousel';

type Props = BoxProps & {
  testimonials: ITestimonialProps[];
};
const review = [
  {
    id: 1,
    username: 'Rohan Verma',
    rating:5,
    review:
      'TressTalent made my job search so much easier! I found the perfect salon in just a few days. Highly recommend!',
  },
  {
    id: 2,
    username: 'Sneha Nair',
    rating:5,
    review:
      'A fantastic platform for salon professionals. The job listings are relevant, and the application process is seamless.',
  },
  {
    id: 3,
    username: 'Ananya Gupta',
    rating:5,
    review:
      'I was struggling to find a good hairstylist job until I came across TressTalent. Now, I’m working at a top-rated salon!',
  },
  {
    id: 4,
    username: 'Amit Patil',
    rating:5,
    review:
      'Great experience using TressTalent! The platform is user-friendly, and I got multiple job offers within a week.',
  },
  // {
  //   id: 5,
  //   username: 'VLCC Salon & Spa',
  //   rating:5,
  //   review:
  //     'TressTalent helped us find skilled stylists effortlessly. The hiring process was smooth, and we got great candidates!',
  // },
];

export function CareerTestimonial({ testimonials, sx, ...other }: Props) {
  const carousel = useCarousel();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 10, md: 15 },
        bgcolor: 'background.neutral',
        mt: -4,
        ...sx,
      }}
      {...other}
    >
      <Container>
        <Box sx={{ maxWidth: 560, mx: 'auto' }}>
          <Typography variant="h2" sx={{ mb: 5, textAlign: 'center' }}>
            What our customer say
          </Typography>

          <Carousel carousel={carousel}>
            {review.map((testimonial) => (
              <TestimonialItem
                key={testimonial.id}
                name={testimonial.username}
                msg={testimonial.review}
                rating={testimonial.rating}
              />
            ))}
          </Carousel>

          <CarouselArrowBasicButtons
            {...carousel.arrows}
            options={carousel.options}
            sx={{
              mt: 2,
              gap: 1,
              width: 1,
              justifyContent: 'center',
              display: { xs: 'none', md: 'flex' },
            }}
          />

          <CarouselDotButtons
            scrollSnaps={carousel.dots.scrollSnaps}
            selectedIndex={carousel.dots.selectedIndex}
            onClickDot={carousel.dots.onClickDot}
            sx={{
              mt: 5,
              width: 1,
              color: 'primary.main',
              justifyContent: 'center',
              display: { xs: 'flex', md: 'none' },
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

type TestimonialItemProps = BoxProps & {
  // testimonial: ITestimonialProps;
  name: string;
  msg: string;
  rating: number;
};

function TestimonialItem({
  className,
  name,
  msg,
  // testimonial,
  rating,
  sx,
  ...other
}: TestimonialItemProps) {
  return (
    <Box
      display="flex"
      alignItems="center"
      flexDirection="column"
      sx={{ textAlign: 'center', ...sx }}
      {...other}
    >
      <Rating value={rating} readOnly />

      <Typography sx={{ my: 3, lineHeight: 1.75, fontSize: { md: 20 } }}>{msg}</Typography>

      <Typography variant="h6" sx={{ mb: 1 }}>
        {name}
      </Typography>

      {/* <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {testimonial.role}
      </Typography> */}
    </Box>
  );
}
