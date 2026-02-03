'use client';

import { Savedcandidateview } from 'src/sections/employer/view/saved-candidate-view';
import withAuth from 'src/utils/auth';

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
    return <Savedcandidateview />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });