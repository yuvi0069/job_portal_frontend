'use client';

import { Myjobsview } from 'src/sections/employer/view/myjobs-view';
import withAuth from 'src/utils/auth';

// export const metadata = { title: `Employer Dashboard | Career - ${CONFIG.appName}` };

const Page = () => {
    return <Myjobsview />;
    
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
