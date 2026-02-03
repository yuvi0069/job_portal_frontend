import { paths } from 'src/routes/paths';
// import { _caseStudies } from 'src/_mock';
// import { CONFIG } from 'src/config-global';
// const imagePath = (name: string) => `${CONFIG.assetsDir}/assets/images/menu/${name}`;

const isLoggedIn = localStorage.getItem('Token') ? true : false;
const loginType = localStorage.getItem('LoginType');

export const pageLinks = [
  {
    subheader: 'Common',
    items: [
      { title: 'Sign in', path: paths.signIn('JobSeeker') },
      { title: 'Sign up', path: paths.signUp },
      // { title: 'Reset password', path: paths.resetPassword },
      // { title: 'Update password', path: paths.updatePassword },
      // { title: 'Verify', path: paths.verify },
      { title: '404 error', path: paths.page404 },
      { title: '500 error', path: paths.page500 },
      { title: 'Maintenance', path: paths.maintenance },
      { title: 'Coming soon', path: paths.comingSoon },
      { title: 'Support', path: paths.support },
      { title: 'Terms of Services', path: paths.TermsofServices },
      { title: 'Privacy Policy', path: paths.PrivacyPolicy },
      { title: 'Verified Email', path: paths.VerifiedEmail },
    ],
  },
];

export const navData = [
  // { title: 'Home', path: '/' },
  // { title: 'Landing', path: paths.career.root },
  { 
    title: loginType === 'Employer' ? 'Search Candidate' : 'Search Jobs', 
    path: loginType === 'Employer' ? paths.candidate : paths.jobs 
  },
  // { title: 'Search Jobs', path: paths.jobs },
  ...(loginType !== 'JobSeeker'
    ? [{ title: 'Post Job', path: isLoggedIn ? paths.postaJobs : paths.signIn('Employer') }]
    : []),
  { title: 'About Us', path: paths.about },
  // { title: 'Components', path: paths.components },
  { title: 'Contact', path: paths.contact },
  // { title: 'Pages', path: paths.pages, children: pageLinks },
  // { title: 'Blog', path: paths.career.blog },
];
