'use client';

import { useParams } from 'next/navigation';
import { Jobapplicationview } from 'src/sections/employer/view/jobapplications-view';
import withAuth from 'src/utils/auth';

const Page = () => {
    const params = useParams();

    const { id } = params;
    return (<Jobapplicationview id={`${id}`} />)
};

export default withAuth(Page, { allowedRoles: ['Employer'] });
