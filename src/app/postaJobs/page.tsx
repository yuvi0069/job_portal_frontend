'use client';

import { Postajobview } from 'src/sections/employer/view/post-a-job-view';
import withAuth from 'src/utils/auth';


const Page = () => {
    return <Postajobview />;
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
