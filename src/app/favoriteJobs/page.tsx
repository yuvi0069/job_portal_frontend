
'use client';

import withAuth from 'src/utils/auth';
import { FavouritejobLandingView } from 'src/sections/jobseeker/view/favoritejob-landing-view';

// ----------------------------------------------------------------------
const Page = () => {
    return <FavouritejobLandingView/>
};

export default withAuth(Page, { allowedRoles: ['JobSeeker'] });